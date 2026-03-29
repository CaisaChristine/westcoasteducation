export type CourseResponseType = {
    _id?: number | string;
    title: string;
    number: number;
    imageUrl: string;
    teacher: string;
    duration: number;
    start: string;
    examination?: string;
    location: string;
    description: string;
}