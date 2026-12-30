import { Routes } from '@angular/router';
import { NewEnquiry } from './pages/new-enquiry/new-enquiry';
import { Statusmaster } from './pages/statusmaster/statusmaster';
import { CategoryMaster } from './pages/category-master/category-master';
import { EnquiryList } from './pages/enquiry-list/enquiry-list';
import { Login } from './pages/login/login';

export const routes: Routes = [
    {
        path: "",
        redirectTo: "home",
        pathMatch: "full"
    },
    {
        path : "home",
        component : NewEnquiry
    },
    {
        path: "status",
        component : Statusmaster
    },
    {
        path : "category",
        component : CategoryMaster
    },
    {
        path: 'enquiry-list',
        component: EnquiryList
    },
    {
        path: "login",
        component : Login
    }
];
