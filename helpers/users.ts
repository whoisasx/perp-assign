import { users, type IUser } from "../store";

export function addUser(userId: string, initialBalance: number) {
  const user: IUser = {
    userId,
    availableBalance: initialBalance,
    lockedMargin: 0,
    totalEquity: 0,
    realizedPnl: 0,
    positions: [],
  };
  users.push(user);
}

export function getUserDetails(userId: string): IUser | null {
  let userDetails: IUser | null = null;
  users.forEach((user) => {
    if (user.userId == userId) userDetails = user;
  });

  return userDetails;
}
