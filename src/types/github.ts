export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

export interface GitHubApiError {
  message: string;
  documentation_url?: string;
}

export interface UserState {
  user: GitHubUser | null;
  isLoading: boolean;
  error: string | null;
}
