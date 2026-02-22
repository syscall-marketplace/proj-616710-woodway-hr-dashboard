// ─── Woodway API raw types ────────────────────────────────────────────────────

export interface WoodwayAuthToken {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: 'Bearer';
}

export interface WoodwayWorkout {
  id: string;
  user_id: number;
  created_at: string;          // ISO 8601
  updated_at: string;
  start: string;               // ISO 8601
  end: string;                 // ISO 8601
  timezone_offset: string;     // e.g. "-05:00"
  sport_name: string;          // e.g. "running", "hiit"
  score_state: 'SCORED' | 'PENDING_SCORE' | 'UNSCORABLE';
  score: WoodwayWorkoutScore | null;
}

export interface WoodwayWorkoutScore {
  strain: number;
  average_heart_rate: number;
  max_heart_rate: number;
  kilojoule: number;
  percent_recorded: number;
  distance_meter: number;
  zone_durations: ZoneDurations;
}

export interface ZoneDurations {
  zone_zero_milli: number;  // < 50% max HR
  zone_one_milli: number;   // 50–60% max HR
  zone_two_milli: number;   // 60–70% max HR  ← Zone 2 target
  zone_three_milli: number; // 70–80% max HR
  zone_four_milli: number;  // 80–90% max HR
  zone_five_milli: number;  // 90–100% max HR
}

export interface WoodwayRestingHR {
  date: string;              // ISO date "YYYY-MM-DD"
  resting_heart_rate: number; // bpm
}

export interface WoodwayRecovery {
  id: string;
  user_id: number;
  created_at: string;
  updated_at: string;
  score_state: 'SCORED' | 'PENDING_SCORE' | 'UNSCORABLE';
  score: WoodwayRecoveryScore | null;
}

export interface WoodwayRecoveryScore {
  user_calibrating: boolean;
  recovery_score: number;     // 0–100
  resting_heart_rate: number; // bpm
  hrv_rmssd_milli: number;
  spo2_percentage: number;
  skin_temp_celsius: number;
}

// ─── Domain / processed types ─────────────────────────────────────────────────

export interface ExperimentConfig {
  startDate: string;           // "YYYY-MM-DD"
  durationWeeks: number;       // 8
  baselineRhrBpm: number;      // 50
  targetRhrBpm: number;        // 45
  zone2WeeklyMinutesTarget: number;  // e.g. 150
  hiitWeeklySessionsTarget: number;  // e.g. 2
}

export interface WeekSummary {
  weekNumber: number;          // 1–8
  startDate: string;           // "YYYY-MM-DD"
  endDate: string;
  zone2Minutes: number;
  hiitSessions: number;
  avgRestingHrBpm: number | null;
  workoutCount: number;
  zone2MinutesTarget: number;
  hiitSessionsTarget: number;
  zone2GoalMet: boolean;
  hiitGoalMet: boolean;
}

export interface DailyDataPoint {
  date: string;                // "YYYY-MM-DD"
  restingHrBpm: number | null;
  zone2Minutes: number;
  isHiitDay: boolean;
  workoutIds: string[];
}

export interface ExperimentProgress {
  config: ExperimentConfig;
  currentWeek: number;
  weeksCompleted: number;
  weekSummaries: WeekSummary[];
  dailyData: DailyDataPoint[];
  latestRestingHr: number | null;
  projectedFinalRhr: number | null;  // linear projection
  totalZone2Minutes: number;
  totalHiitSessions: number;
  overallZone2GoalPct: number;  // 0–100
  overallHiitGoalPct: number;   // 0–100
}

// ─── API response wrappers ────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  records: T[];
  next_token?: string;
}
