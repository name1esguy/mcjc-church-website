// This file contains TypeScript interfaces and types used throughout the application.

export interface UserProfile {
    id: string;
    name: string;
    email: string;
    role: string;
    availability: boolean;
}

export interface Event {
    id: string;
    title: string;
    date: string;
    time: string;
    location: string;
    description?: string;
}

export interface Setlist {
    id: string;
    title: string;
    songs: string[];
    dateCreated: string;
    createdBy: string;
}

export interface Announcement {
    id: string;
    message: string;
    date: string;
    author: string;
}