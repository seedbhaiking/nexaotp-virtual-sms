import { IconFlame, IconCheck, IconLock } from "@tabler/icons-react";
import { DAILY_MISSIONS } from "~/data/mock-data";
import styles from "./daily-mission.module.css";

export default function DailyMissionPage() {
  const completedCount = DAILY_MISSIONS.filter((m) => m.completed).length;
  const totalCount = DAILY_MISSIONS.length;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerIcon}>
          <IconFlame size={24} />
        </div>
        <div className={styles.headerText}>
          <h1 className={styles.title}>Daily Mission</h1>
          <p className={styles.subtitle}>Complete missions to unlock rewards</p>
        </div>
        <div className={styles.progress}>
          <span className={styles.progressLabel}>{completedCount}/{totalCount} Complete</span>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className={styles.missions}>
        {DAILY_MISSIONS.map((mission) => (
          <div
            key={mission.id}
            className={`${styles.missionCard} ${mission.completed ? styles.completed : ''}`}
          >
            <div className={styles.missionIcon}>
              {mission.completed ? (
                <IconCheck size={20} className={styles.checkIcon} />
              ) : (
                <IconFlame size={20} className={styles.flameIcon} />
              )}
            </div>

            <div className={styles.missionContent}>
              <div className={styles.missionTitle}>{mission.title}</div>
              <div className={styles.missionDesc}>{mission.description}</div>
              <div className={styles.missionBar}>
                <div className={styles.missionTrack}>
                  <div
                    className={styles.missionFill}
                    style={{ width: `${Math.min(100, (mission.current / mission.target) * 100)}%` }}
                  />
                </div>
                <span className={styles.missionCount}>
                  {Math.min(mission.current, mission.target)}/{mission.target}
                </span>
              </div>
            </div>

            <div className={styles.rewardArea}>
              {mission.completed ? (
                <div className={styles.rewardClaimed}>
                  <IconCheck size={12} />
                  Claimed
                </div>
              ) : (
                <div className={styles.rewardLocked}>
                  <IconLock size={12} />
                  {mission.reward}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
