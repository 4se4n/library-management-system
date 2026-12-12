import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    create(req: any, dto: CreateBookingDto): Promise<any>;
    findAll(): any;
}
export declare class SpacesController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    findAll(): Promise<any>;
}
