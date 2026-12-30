CREATE INDEX IF NOT EXISTS tc_game_activity ON fv_activity(game,taps);
CREATE INDEX IF NOT EXISTS tc_review_history ON tc_actions(version);
CREATE INDEX IF NOT EXISTS tc_discovery ON tc_games(updated DESC) WHERE locked=0 AND live IS NOT NULL;
