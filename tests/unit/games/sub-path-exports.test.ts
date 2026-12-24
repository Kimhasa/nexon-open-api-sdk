import { readFileSync, readdirSync } from 'node:fs';
import { basename, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { beforeAll, describe, it, expect } from 'vitest';
import * as root from '../../../src/index.js';
import * as maplestory from '../../../src/games/maplestory/index.js';
import * as maplestoryM from '../../../src/games/maplestory-m/index.js';
import * as maplestorySEA from '../../../src/games/maplestory-sea/index.js';
import * as maplestoryTW from '../../../src/games/maplestory-tw/index.js';
import * as fcOnline from '../../../src/games/fc-online/index.js';
import * as firstDescendant from '../../../src/games/first-descendant/index.js';
import * as mabinogiHeroes from '../../../src/games/mabinogi-heroes/index.js';
import * as suddenAttack from '../../../src/games/sudden-attack/index.js';
import * as kartrider from '../../../src/games/kartrider/index.js';
import * as baram from '../../../src/games/baram/index.js';
import * as mabinogi from '../../../src/games/mabinogi/index.js';
import * as baramYeon from '../../../src/games/baram-yeon/index.js';
import * as v4 from '../../../src/games/v4/index.js';
import * as hit2 from '../../../src/games/hit2/index.js';
import * as platform from '../../../src/games/platform/index.js';

// sub-path 이름은 package.json 의 exports 키와 같다
const SUB_PATHS = [
  { subPath: 'maplestory', entry: maplestory, ClientClass: maplestory.MapleStoryClient },
  { subPath: 'maplestory-m', entry: maplestoryM, ClientClass: maplestoryM.MapleStoryMClient },
  {
    subPath: 'maplestory-sea',
    entry: maplestorySEA,
    ClientClass: maplestorySEA.MapleStorySEAClient,
  },
  { subPath: 'maplestory-tw', entry: maplestoryTW, ClientClass: maplestoryTW.MapleStoryTWClient },
  { subPath: 'fconline', entry: fcOnline, ClientClass: fcOnline.FcOnlineClient },
  {
    subPath: 'first-descendant',
    entry: firstDescendant,
    ClientClass: firstDescendant.FirstDescendantClient,
  },
  {
    subPath: 'mabinogi-heroes',
    entry: mabinogiHeroes,
    ClientClass: mabinogiHeroes.MabinogiHeroesClient,
  },
  { subPath: 'sudden-attack', entry: suddenAttack, ClientClass: suddenAttack.SuddenAttackClient },
  { subPath: 'kartrider', entry: kartrider, ClientClass: kartrider.KartriderClient },
  { subPath: 'baram', entry: baram, ClientClass: baram.BaramClient },
  { subPath: 'mabinogi', entry: mabinogi, ClientClass: mabinogi.MabinogiClient },
  { subPath: 'baram-yeon', entry: baramYeon, ClientClass: baramYeon.BaramYeonClient },
  { subPath: 'v4', entry: v4, ClientClass: v4.V4Client },
  { subPath: 'hit2', entry: hit2, ClientClass: hit2.Hit2Client },
  { subPath: 'platform', entry: platform, ClientClass: platform.PlatformClient },
] as const;

const REPO_ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const SRC_ROOT = resolve(REPO_ROOT, 'src');
const GAMES_ROOT = resolve(SRC_ROOT, 'games');

/** EA SPORTS FC 온라인만 디렉터리 이름이 sub-path와 다르다. */
function gameDirectory(subPath: string): string {
  return subPath === 'fconline' ? 'fc-online' : subPath;
}

// 다른 모듈이 쓰도록 export 하지만 사용자에게는 공개하지 않는 파일 (게임 디렉터리와 카테고리 디렉터리)
const INTERNAL_FILES: ReadonlyMap<string, string> = new Map([
  ['shapes.ts', '런타임 응답 검증에 쓰는 shape 상수'],
  ['endpoints.ts', '요청 URL 상수'],
  ['input.ts', '요청 전 입력 검증 함수'],
]);

// 공개 타입과 같은 파일에 있어서 이름으로 하나씩 제외하는 내부 구현
const INTERNAL_DECLARATIONS: ReadonlyMap<string, string> = new Map([
  [
    'maplestory-tw/query-params.ts: formatTaiwanDate',
    'sub-client 생성자가 기본값으로 쓰는 날짜 변환',
  ],
  ['maplestory-tw/query-params.ts: ocidDateParams', '메서드가 쿼리를 만들 때 쓰는 함수'],
]);

// 공개 선언이 참조하지만 사용자가 이름으로 쓸 일이 없어 내보내지 않는 선언
const UNNAMED_REFERENCES: ReadonlyMap<string, string> = new Map([
  ['Brand', '식별자 타입을 만드는 도구. 사용자는 OCID 처럼 만들어진 타입만 쓴다'],
  ['AbstractGameClient', '게임 Client의 내부 상위 클래스'],
  ['AbstractMapleBaseClient', '날짜 조회가 있는 메이플 게임 Client의 내부 상위 클래스'],
  ['ArrayShape', '내부 함수 arrayOf 로만 만드는 배열 응답 검증 설정'],
]);

interface PublicDeclaration {
  readonly name: string;
  readonly node: ts.Declaration;
  /** 클래스, 함수, 상수처럼 실행 중에도 있어야 하는 선언이면 true. */
  readonly isValue: boolean;
}

/** 타입 이름은 실행하면 사라지므로 소스를 컴파일러로 읽어 진입점마다 무엇을 내보내는지 모은다. */
class SourceModel {
  private readonly checker: ts.TypeChecker;

  constructor(private readonly program: ts.Program) {
    this.checker = program.getTypeChecker();
  }

  static load(): SourceModel {
    const configFile = resolve(REPO_ROOT, 'tsconfig.json');
    const { config } = ts.readConfigFile(configFile, ts.sys.readFile) as { config: unknown };
    const { fileNames, options } = ts.parseJsonConfigFileContent(config, ts.sys, REPO_ROOT);
    // 이름만 따라가면 되므로 @types 패키지를 읽지 않아 시간을 줄인다
    return new SourceModel(ts.createProgram(fileNames, { ...options, types: [], noEmit: true }));
  }

  exportsOf(file: string): Map<string, PublicDeclaration> {
    const source = this.program.getSourceFile(file);
    const module = source && this.checker.getSymbolAtLocation(source);
    if (!module) throw new Error(`모듈이 아닙니다: ${file}`);
    const result = new Map<string, PublicDeclaration>();
    for (const symbol of this.checker.getExportsOfModule(module)) {
      const target = this.resolve(symbol);
      const node = target.declarations?.[0];
      if (!node) throw new Error(`선언을 찾지 못했습니다: ${symbol.name} (${file})`);
      const isValue = (target.flags & ts.SymbolFlags.Value) !== 0;
      result.set(symbol.name, { name: symbol.name, node, isValue });
    }
    return result;
  }

  /** 게임 디렉터리의 파일들이 export 하는 선언 (게임 진입점과 내부 파일은 제외). */
  declarationsIn(directory: string): (PublicDeclaration & { readonly key: string })[] {
    const gameRoot = resolve(GAMES_ROOT, directory);
    return this.program
      .getSourceFiles()
      .map(({ fileName }) => ({ fileName, path: posixRelative(gameRoot, fileName) }))
      .filter(({ path }) => !path.startsWith('..') && path !== 'index.ts')
      .filter(({ path }) => !INTERNAL_FILES.has(basename(path)))
      .flatMap(({ fileName, path }) =>
        [...this.exportsOf(fileName).values()].map((declaration) => ({
          ...declaration,
          key: `${directory}/${path}: ${declaration.name}`,
        })),
      );
  }

  /**
   * 공개 선언의 시그니처를 따라가며 만나는 src 의 선언 중 공개되지 않은 것을 찾는다.
   * export 키워드가 없는 interface도 여기서 걸린다.
   */
  hiddenReferences(entry: ReadonlyMap<string, PublicDeclaration>, scope: string): string[] {
    const exported = new Set([...entry.values()].map(({ node }) => node));
    const queue = [...exported];
    const seen = new Set(queue);
    const hidden: string[] = [];
    for (let node = queue.pop(); node; node = queue.pop()) {
      const user = nameOf(node);
      for (const target of this.signatureReferences(node)) {
        if (seen.has(target)) continue;
        seen.add(target);
        const name = nameOf(target);
        if (!exported.has(target) && UNNAMED_REFERENCES.has(name)) continue;
        const { fileName } = target.getSourceFile();
        if (!exported.has(target) && !posixRelative(scope, fileName).startsWith('..')) {
          hidden.push(`${posixRelative(SRC_ROOT, fileName)}: ${name} (${user} 가 참조)`);
        }
        queue.push(target);
      }
    }
    return hidden.sort();
  }

  private signatureReferences(declaration: ts.Declaration): Set<ts.Declaration> {
    const found = new Set<ts.Declaration>();
    const visit = (node: ts.Node): void => {
      if (ts.isBlock(node) || isHiddenMember(node)) return;
      // 기본값과 초기값은 시그니처가 아니므로 타입 표기만 본다
      if (
        ts.isParameter(node) ||
        ts.isPropertyDeclaration(node) ||
        ts.isVariableDeclaration(node)
      ) {
        if (node.type) visit(node.type);
        return;
      }
      if (ts.isIdentifier(node)) {
        const symbol = this.checker.getSymbolAtLocation(node);
        const target = symbol && this.resolve(symbol).declarations?.[0];
        if (target && target !== declaration && isTopLevelInSrc(target)) found.add(target);
      }
      ts.forEachChild(node, visit);
    };
    visit(declaration);
    return found;
  }

  private resolve(symbol: ts.Symbol): ts.Symbol {
    return symbol.flags & ts.SymbolFlags.Alias ? this.checker.getAliasedSymbol(symbol) : symbol;
  }
}

function posixRelative(from: string, to: string): string {
  return relative(from, to).replaceAll('\\', '/');
}

function nameOf(node: ts.Declaration): string {
  return ts.getNameOfDeclaration(node)?.getText() ?? '(이름 없음)';
}

function isHiddenMember(node: ts.Node): boolean {
  if (!ts.isClassElement(node)) return false;
  const flags = ts.getCombinedModifierFlags(node);
  return (flags & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected)) !== 0;
}

function isTopLevelInSrc(node: ts.Declaration): boolean {
  if (ts.isSourceFile(node)) return false;
  const statement = ts.isVariableDeclaration(node) ? node.parent.parent : node;
  return (
    ts.isSourceFile(statement.parent) &&
    !posixRelative(SRC_ROOT, statement.parent.fileName).startsWith('..')
  );
}

describe('공개 진입점의 export 누락', () => {
  let model: SourceModel;
  let rootExports: Map<string, PublicDeclaration>;

  beforeAll(() => {
    model = SourceModel.load();
    rootExports = model.exportsOf(resolve(SRC_ROOT, 'index.ts'));
  }, 60_000);

  it('package.json 의 sub-path, 게임 디렉터리, 이 테스트의 목록이 서로 같다', () => {
    const { exports } = JSON.parse(readFileSync(resolve(REPO_ROOT, 'package.json'), 'utf8')) as {
      exports: Record<string, unknown>;
    };
    const subPaths = SUB_PATHS.map(({ subPath }) => subPath);
    const published = Object.keys(exports).filter((key) => key !== '.' && key !== './package.json');
    const directories = readdirSync(GAMES_ROOT).filter((name) => !name.startsWith('_'));

    expect(published.sort()).toEqual(subPaths.map((subPath) => `./${subPath}`).sort());
    expect(directories.sort()).toEqual(subPaths.map(gameDirectory).sort());
  });

  describe.each(SUB_PATHS)('nexon-open-api/$subPath', ({ subPath, entry }) => {
    const directory = gameDirectory(subPath);
    const entryFile = resolve(GAMES_ROOT, directory, 'index.ts');

    it('게임 디렉터리의 Client, 타입, 도우미를 모두 내보낸다', () => {
      const exported = model.exportsOf(entryFile);
      const missing = model
        .declarationsIn(directory)
        .filter(({ key }) => !INTERNAL_DECLARATIONS.has(key))
        // `export type` 으로만 내보낸 클래스와 상수는 실행 중에 없으므로 실제 모듈에서도 확인한다
        .filter(
          ({ name, node, isValue }) =>
            exported.get(name)?.node !== node || (isValue && !(name in entry)),
        )
        .map(({ key }) => key);

      expect(missing).toEqual([]);
    });

    it('내보내는 이름이 루트에서도 같은 선언으로 나온다', () => {
      const rootModule: Record<string, unknown> = root;
      const missing = [...model.exportsOf(entryFile).values()]
        .filter(({ name, node }) => rootExports.get(name)?.node !== node)
        .map(({ name }) => name);

      expect(missing).toEqual([]);
      for (const [name, value] of Object.entries(entry)) expect(rootModule[name]).toBe(value);
    });

    it('공개 시그니처와 응답 타입이 참조하는 게임 타입을 모두 내보낸다', () => {
      expect(model.hiddenReferences(model.exportsOf(entryFile), GAMES_ROOT)).toEqual([]);
    });
  });

  it('루트의 공개 선언이 참조하는 타입을 모두 내보낸다', () => {
    expect(model.hiddenReferences(rootExports, SRC_ROOT)).toEqual([]);
  });

  it('예외 목록에는 지금도 쓰는 내부 선언만 남긴다', () => {
    const keys = SUB_PATHS.flatMap(({ subPath }) =>
      model.declarationsIn(gameDirectory(subPath)).map(({ key }) => key),
    );

    expect([...INTERNAL_DECLARATIONS.keys()].filter((key) => !keys.includes(key))).toEqual([]);
    expect([...UNNAMED_REFERENCES.keys()].filter((name) => rootExports.has(name))).toEqual([]);
  });
});

describe('게임 sub-path 진입점의 HttpClient export', () => {
  describe.each(SUB_PATHS)('nexon-open-api/$subPath', ({ entry, ClientClass }) => {
    it('HttpClient 를 export하고 루트의 HttpClient 와 같은 클래스다', () => {
      expect(entry.HttpClient).toBeTypeOf('function');
      expect(entry.HttpClient).toBe(root.HttpClient);
    });

    it('sub-path의 HttpClient 로 게임 Client를 생성한다', () => {
      const config: maplestory.HttpClientConfig = { apiKey: 'test-api-key' };
      const client = new ClientClass(new entry.HttpClient(config));

      expect(client).toBeInstanceOf(ClientClass);
    });
  });
});
