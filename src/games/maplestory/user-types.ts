// GET /maplestory/v1/user/achievement

/** 달성한 업적 하나. `client.maplestory.getAchievement()` 응답의 `achievement_achieve` 에 들어 있다. */
export interface AchievementInfo {
  /** 업적 이름 */
  readonly achievement_name: string;
  /** 업적 설명 */
  readonly achievement_description: string;
}

/** 메이플스토리 계정 하나가 달성한 업적. `client.maplestory.getAchievement()` 응답의 `account_list` 에 들어 있다. */
export interface AccountAchievement {
  /** 메이플스토리 계정 식별자 */
  readonly account_id: string;
  /** 달성한 업적 목록 */
  readonly achievement_achieve: AchievementInfo[];
}

/** API Key를 발급받은 계정이 달성한 업적. `client.maplestory.getAchievement()` 의 응답이다. */
export interface Achievement {
  /** 메이플스토리 계정 목록 */
  readonly account_list: AccountAchievement[];
}
