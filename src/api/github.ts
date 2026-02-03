import type { GitHubUser, GitHubApiError } from '../types/github';

const GITHUB_API_BASE = 'https://api.github.com';

export async function fetchGitHubUser(username: string): Promise<GitHubUser> {
  const response = await fetch(`${GITHUB_API_BASE}/users/${username}`);

  if (!response.ok) {
    const errorData: GitHubApiError = await response.json();

    if (response.status === 404) {
      throw new Error(`User "${username}" not found`);
    }

    throw new Error(errorData.message || 'Failed to fetch user data');
  }

  const userData: GitHubUser = await response.json();
  return userData;
}
