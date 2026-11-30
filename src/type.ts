import type { Dayjs } from "dayjs";

export type CustomerData = {
    firstname: string;
    lastname: string;
    streetaddress: string;
    postcode: string;
    city: string;
    email: string;
    phone: string;
    _links?: {
        self: {
            href: string;
        },
        customer: {
            href: string;
        },
        trainings: {
            href: string;
        }
    }

}

export type TrainingsData = {
    date: Dayjs | null;
    duration: number;
    activity: string;
    customer?: string;
    _links?: {
        self: {
            href: string;
        },
        training: {
            href: string;
        },
        customer: {
            href: string;
        }
    }
}