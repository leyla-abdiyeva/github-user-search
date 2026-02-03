import type { GitHubUser } from '../../types/github';
import styles from './UserCard.module.css';

interface UserCardProps {
  user: GitHubUser;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <div className={styles.card}>
      <img src={user.avatar_url} alt={`${user.login}'s avatar`} className={styles.avatar} />
      <div className={styles.info}>
        <h2 className={styles.name}>{user.name || user.login}</h2>
        <p className={styles.username}>@{user.login}</p>
        {user.bio && <p className={styles.bio}>{user.bio}</p>}
        <div className={styles.stats}>
          <span className={styles.stat}>
            <strong>{user.public_repos}</strong> repos
          </span>
          <span className={styles.stat}>
            <strong>{user.followers}</strong> followers
          </span>
          <span className={styles.stat}>
            <strong>{user.following}</strong> following
          </span>
        </div>
        <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.profileLink}
        >
          View GitHub Profile
        </a>
      </div>
    </div>
  );
}
