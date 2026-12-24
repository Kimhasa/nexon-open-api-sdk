// GET /static/suddenattack/meta/logo

/** 서든어택 로고. `client.suddenAttack.metadata.getLogo()` 의 응답이다. */
export interface SuddenAttackLogo {
  /** 서든어택 로고 이미지 주소 */
  readonly logo_image: string;
}

// GET /static/suddenattack/meta/grade

/** 통합 계급 배지 한 개. `client.suddenAttack.metadata.getGrade()` 는 이 배열을 돌려준다. */
export interface SuddenAttackGradeMeta {
  /** 통합 계급 이름 */
  readonly grade: string;
  /** 통합 계급 배지 이미지 주소 */
  readonly grade_image: string;
}

// GET /static/suddenattack/meta/season_grade

/** 시즌 계급 배지 한 개. `client.suddenAttack.metadata.getSeasonGrade()` 는 이 배열을 돌려준다. */
export interface SuddenAttackSeasonGradeMeta {
  /** 시즌 계급 이름 */
  readonly season_grade: string;
  /** 시즌 계급 배지 이미지 주소 */
  readonly season_grade_image: string;
}

// GET /static/suddenattack/meta/tier

/** 랭크전 티어 배지 한 개. `client.suddenAttack.metadata.getTier()` 는 이 배열을 돌려준다. */
export interface SuddenAttackTierMeta {
  /** 랭크전 티어 이름 (예: `BRONZE I`) */
  readonly tier: string;
  /** 랭크전 티어 배지 이미지 주소 */
  readonly tier_image: string;
}
