
export enum Screen {
  Home = 'HOME',
  Scratch = 'SCRATCH',
  Spin = 'SPIN',
  Wallet = 'WALLET',
  History = 'HISTORY'
}

export enum TransactionType {
  EARN = 'EARN',
  WITHDRAW = 'WITHDRAW'
}

export interface Transaction {
  type: TransactionType;
  title: string;
  date: string;
  amount: number;
  source: string;
}
