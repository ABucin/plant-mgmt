import { Component, signal } from '@angular/core';
import { Toast } from '@openng/optimus-ui/toast';
import { MenuItem, MessageService } from '@openng/optimus-ui/api';
import { Menu } from '@openng/optimus-ui/menu';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Toolbar } from '@openng/optimus-ui/toolbar';
import { Button} from '@openng/optimus-ui/button';

@Component({
    imports: [Toast, Menu, RouterOutlet, Toolbar, Button, RouterLink],
    providers: [MessageService],
    selector: 'app-root',
    styleUrl: './app.scss',
    templateUrl: './app.html',
})
export class App {
    public menuItems = signal<MenuItem[]>([
        {
            label: 'Dashboard',
            icon: 'pi pi-home',
            routerLink: '/dashboard',
        },
        {
            label: 'Locations',
            icon: 'pi pi-map-marker',
            routerLink: '/locations',
        },
        {
            label: 'Rooms',
            icon: 'pi pi-objects-column',
            routerLink: '/rooms',
        },
        {
            label: 'Plants',
            icon: 'pi pi-sun',
            routerLink: '/plants',
        },
    ]);
}
