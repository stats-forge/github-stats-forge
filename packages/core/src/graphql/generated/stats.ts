// Generated file — see .github/CONTRIBUTING.md

import { graphqlDocument } from '../graphqlDocument.ts';

import type * as Types from './common.ts';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type RepoNodeFragment = { nameWithOwner: string; stargazerCount: number };

export type RepoStarsFragment = {
  repositories: {
    nodes: Array<{ nameWithOwner: string; stargazerCount: number } | null> | null;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
  };
};

export type UserReposQueryVariables = Exact<{
  login: string;
  after?: string | null | undefined;
  ownerAffiliations?:
    | Array<Types.RepositoryAffiliation | null | undefined>
    | Types.RepositoryAffiliation
    | null
    | undefined;
  privacy?: Types.RepositoryPrivacy | null | undefined;
}>;

export type UserReposQuery = {
  user: {
    repositories: {
      nodes: Array<{ nameWithOwner: string; stargazerCount: number } | null> | null;
      pageInfo: { hasNextPage: boolean; endCursor: string | null };
    };
  } | null;
};

export type UserInfoQueryVariables = Exact<{
  login: string;
  after?: string | null | undefined;
  includeMergedPullRequests: boolean;
  includeDiscussions: boolean;
  includeDiscussionsAnswers: boolean;
  startTime?: string | null | undefined;
  endTime?: string | null | undefined;
  ownerAffiliations?:
    | Array<Types.RepositoryAffiliation | null | undefined>
    | Types.RepositoryAffiliation
    | null
    | undefined;
  privacy?: Types.RepositoryPrivacy | null | undefined;
  includeUserRepositories: boolean;
}>;

export type UserInfoQuery = {
  user: {
    name: string | null;
    login: string;
    range: { totalCommitContributions: number; totalPullRequestReviewContributions: number };
    repositoriesContributedTo: { totalCount: number };
    pullRequests: { totalCount: number };
    mergedPullRequests?: { totalCount: number };
    openIssues: { totalCount: number };
    closedIssues: { totalCount: number };
    followers: { totalCount: number };
    repositoryDiscussions?: { totalCount: number };
    repositoryDiscussionComments?: { totalCount: number };
    contributionsCollection: { contributionYears: Array<number> };
    repositories: {
      nodes: Array<{ nameWithOwner: string; stargazerCount: number } | null> | null;
      pageInfo: { hasNextPage: boolean; endCursor: string | null };
    };
  } | null;
};

export type RangeContributionsFragment = {
  totalCommitContributions: number;
  totalPullRequestReviewContributions: number;
  contributionCalendar: { totalContributions: number };
};

export type RangeContributionsByRepoFragment = {
  commitContributionsByRepository: Array<{
    repository: { nameWithOwner: string; isPrivate: boolean };
    contributions: { totalCount: number };
  }>;
  issueContributionsByRepository: Array<{
    repository: { nameWithOwner: string; isPrivate: boolean };
    contributions: { totalCount: number };
  }>;
  pullRequestContributionsByRepository: Array<{
    repository: { nameWithOwner: string; isPrivate: boolean };
    contributions: { totalCount: number };
  }>;
  repositoryContributions?: {
    nodes: Array<{ repository: { nameWithOwner: string; isPrivate: boolean } } | null> | null;
  };
};

export const UserReposDocument = graphqlDocument<UserReposQuery, UserReposQueryVariables>(`
query userRepos($login: String!, $after: String, $ownerAffiliations: [RepositoryAffiliation], $privacy: RepositoryPrivacy) {
  user(login: $login) {
    ...RepoStars
  }
}
fragment RepoStars on User {
  repositories(
    first: 100
    after: $after
    ownerAffiliations: $ownerAffiliations
    privacy: $privacy
    orderBy: { direction: DESC, field: STARGAZERS }
  ) {
    nodes {
      ...RepoNode
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
fragment RepoNode on Repository {
  nameWithOwner
  stargazerCount
}`);

export const UserInfoDocument = graphqlDocument<UserInfoQuery, UserInfoQueryVariables>(`
query userInfo($login: String!, $after: String, $includeMergedPullRequests: Boolean!, $includeDiscussions: Boolean!, $includeDiscussionsAnswers: Boolean!, $startTime: DateTime = null, $endTime: DateTime = null, $ownerAffiliations: [RepositoryAffiliation], $privacy: RepositoryPrivacy, $includeUserRepositories: Boolean!) {
  user(login: $login) {
    name
    login
    range: contributionsCollection(from: $startTime, to: $endTime) {
      totalCommitContributions
      totalPullRequestReviewContributions
    }
    repositoriesContributedTo(
      first: 1
      contributionTypes: [COMMIT, ISSUE, PULL_REQUEST, REPOSITORY]
      includeUserRepositories: $includeUserRepositories
    ) {
      totalCount
    }
    pullRequests(first: 1) {
      totalCount
    }
    mergedPullRequests: pullRequests(states: MERGED) @include(if: $includeMergedPullRequests) {
      totalCount
    }
    openIssues: issues(states: OPEN) {
      totalCount
    }
    closedIssues: issues(states: CLOSED) {
      totalCount
    }
    followers {
      totalCount
    }
    repositoryDiscussions @include(if: $includeDiscussions) {
      totalCount
    }
    repositoryDiscussionComments(onlyAnswers: true) @include(if: $includeDiscussionsAnswers) {
      totalCount
    }
    contributionsCollection {
      contributionYears
    }
    ...RepoStars
  }
}
fragment RepoStars on User {
  repositories(
    first: 100
    after: $after
    ownerAffiliations: $ownerAffiliations
    privacy: $privacy
    orderBy: { direction: DESC, field: STARGAZERS }
  ) {
    nodes {
      ...RepoNode
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
fragment RepoNode on Repository {
  nameWithOwner
  stargazerCount
}`);
