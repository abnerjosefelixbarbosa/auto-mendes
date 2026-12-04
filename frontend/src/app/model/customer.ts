import { CustomerType } from "./customer-type";
import { Sale } from "./sale";

export interface Customer {
    id: string | null;
    name: string | null;
    document: string | null;
    email: string | null;
    phone: string | null;
    customerType: CustomerType | null;
    sales: Sale[] | null;
}
