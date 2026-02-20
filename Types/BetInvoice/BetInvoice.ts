export interface LastGames {
    id: number;
    invoice_name: string;
    color: string;
  }
  
  export interface Invoices {
    id: number;
    invoice_name: string;
    numbers:  NumberData[];
  }
  export interface  NumberData  {
    id: number;
    number: string;
    amount: string;
    win_amount: string;
    checked: boolean;
  }
  
  