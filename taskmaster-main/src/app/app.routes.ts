import { Routes } from '@angular/router';
import { MenuComponent } from './menu/menu.component';
import { LoginComponent } from './login/login.component';
import { SignUpComponent} from './sign-up/sign-up.component';
import { ResetPasswordComponent} from './reset-password/reset-password.component';
import {HomeComponent} from './home/home.component';
import {GroupsComponent} from './groups/groups.component';
import {TasksComponent} from './tasks/tasks.component';
import {ProfileComponent} from './profile/profile.component';
import {GroupCreationComponent} from './group-creation/group-creation.component';
import {GroupModificationComponent} from './group-modification/group-modification.component';
import {GroupEditModalComponent} from './group-edit-modal/group-edit-modal.component';
import {GroupVisualisationComponent} from './group-visualisation/group-visualisation.component';
import {TaskGroupSelectionComponent} from './task-group-selection/task-group-selection.component';
import {TaskCreationComponent} from './task-creation/task-creation.component';
import {TasksListComponent} from './tasks-list/tasks-list.component';
import {ViewTaskComponent} from './view-task/view-task.component';
import {TaskModificationComponent} from './task-modification/task-modification.component';
import {TaskCheckUpComponent} from './task-check-up/task-check-up.component';
import {GroupModificationMenuComponent} from './group-modification-menu/group-modification-menu.component';
import {GroupSuppressionComponent} from './group-suppression/group-suppression.component';
import {authGuard} from './_guards/auth.guard';
import {roleGuard} from './_guards/role.guard';
import {ForbiddenComponent} from './forbidden/forbidden.component';
import {PageNotFoundComponent} from './page-not-found/page-not-found.component';



export const routes: Routes = [
  { path: '', component: LoginComponent, canActivate: [authGuard]},
  { path: 'sign-up', component: SignUpComponent},
  { path: 'reset-password', component: ResetPasswordComponent},
  { path: 'home', component: HomeComponent},
  { path: 'menu', component: MenuComponent},
  { path: 'groups', component: GroupsComponent, canActivate:[roleGuard]},
  { path: 'tasks', component: TasksComponent, canActivate:[roleGuard]},
  { path: 'profile', component: ProfileComponent},
  { path: 'group-creation', component: GroupCreationComponent, canActivate:[roleGuard] },
  { path: 'group-modification', component: GroupModificationComponent, canActivate:[roleGuard]},
  { path: 'group-edit/:id', component: GroupEditModalComponent, canActivate:[roleGuard]},
  { path: 'group-visualisation', component: GroupVisualisationComponent},
  { path: 'task-group-selection', component: TaskGroupSelectionComponent, canActivate:[roleGuard]},
  { path: 'task-creation/:id', component: TaskCreationComponent, canActivate:[roleGuard]},
  { path: 'view-task', component: ViewTaskComponent, canActivate:[roleGuard]},
  { path: 'tasks-list', component: TasksListComponent},
  { path: 'task-modification/:id', component: TaskModificationComponent},
  { path: 'task-check-up', component: TaskCheckUpComponent, canActivate:[roleGuard]},
  { path: 'group-modification-menu/:groupName', component: GroupModificationMenuComponent, canActivate:[roleGuard] },
  { path: 'group-suppression', component: GroupSuppressionComponent, canActivate:[roleGuard]},
  { path: 'forbidden', component: ForbiddenComponent},
  { path: '**', component: PageNotFoundComponent, title: 'Page introuvable'}
];
