import { IconTrophy, IconMedal, IconFlame } from "@tabler/icons-react";
import { TOP_USERS } from "~/data/mock-data";
import styles from "./top-users.module.css";

const RANK_COLORS = ['#f59e0b', '#94a3b8', '#b45309'];

export default function TopUsersPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerIcon}>
          <IconTrophy size={24} />
        </div>
        <div>
          <h1 className={styles.title}>Top Users</h1>
          <p className={styles.subtitle}>Leaderboard — updated every hour</p>
        </div>
      </div>

      <div className={styles.podium}>
        {TOP_USERS.slice(0, 3).map((user) => (
          <div key={user.rank} className={`${styles.podiumCard} ${styles[`rank${user.rank}`]}`}>
            <div className={styles.podiumRank}>
              {user.rank === 1 ? <IconTrophy size={20} /> : <IconMedal size={18} />}
            </div>
            <div className={styles.podiumAvatar}>{user.avatar}</div>
            <div className={styles.podiumName}>{user.username}</div>
            <div className={styles.podiumOtps}>{user.totalOtps.toLocaleString()}</div>
            <div className={styles.podiumLabel}>OTPs</div>
          </div>
        ))}
      </div>

      <div className={styles.tableCard}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Rank</th>
              <th className={styles.th}>User</th>
              <th className={styles.th}>Engine</th>
              <th className={styles.th}>Total OTPs</th>
              <th className={styles.th}>Success Rate</th>
            </tr>
          </thead>
          <tbody>
            {TOP_USERS.map((user) => (
              <tr key={user.rank} className={styles.tr}>
                <td className={styles.td}>
                  <span
                    className={styles.rankBadge}
                    style={{ color: RANK_COLORS[user.rank - 1] ?? 'var(--color-text-muted)' }}
                  >
                    #{user.rank}
                  </span>
                </td>
                <td className={styles.td}>
                  <div className={styles.userCell}>
                    <div className={styles.userAvatar}>{user.avatar}</div>
                    <span className={styles.userName}>{user.username}</span>
                    {user.rank <= 3 && <IconFlame size={14} className={styles.hotIcon} />}
                  </div>
                </td>
                <td className={styles.td}>
                  <span className={styles.engineBadge}>{user.engine}</span>
                </td>
                <td className={styles.td}>
                  <span className={styles.otpCount}>{user.totalOtps.toLocaleString()}</span>
                </td>
                <td className={styles.td}>
                  <div className={styles.rateCell}>
                    <div className={styles.rateBar}>
                      <div
                        className={styles.rateFill}
                        style={{ width: `${user.successRate}%` }}
                      />
                    </div>
                    <span className={styles.rateText}>{user.successRate}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
