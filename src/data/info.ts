interface ContactItem {
    name: string,
    value: string
}

interface Info {
    name: string;
    image: string;
    contact: ContactItem[];
    social: ContactItem[];
}


export const INFO: Info = {
    name: 'neha gurnalkar',
    image: "/Images/Delhi.jpg",
    contact: [
        { name: 'email', value: 'nehagurnalkar@gmail.com' },
        { name: 'mobile', value: '+91 8010239903' },
        { name: 'address', value: 'pune, maharashtra' },
    ],
    social: [
        { name: 'instagram', value: 'https://www.instagram.com/' },
        { name: 'x(twitter)', value: 'https://x.com/' },
        { name: 'linkedin', value: 'https://www.linkedin.com/' },
    ]
}