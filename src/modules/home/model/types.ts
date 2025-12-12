export interface AboutFund {
    id: number;
    title: string;
    description: string;
    images: string[];
}

export interface KeyProgram {
    id: number;
    title: string;
    image: string;
}

export interface Partner {
    id: number;
    title: string;
    logo: string;
}

// FAQ
export interface FAQ {
    id: number;
    question: string;
    answer: string;
}