import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';

import { MatIconModule } from '@angular/material/icon';

import { TodoComponent } from './shared/components/MachineTest CRUD/todo/todo.component';
import { StudentComponent } from './shared/components/MachineTest CRUD/student/student.component';
import { PostComponent } from './shared/components/MachineTest CRUD/post/post.component';
import { ProductComponent } from './shared/components/MachineTest CRUD/product/product.component';
import { MovieComponent } from './shared/components/MachineTest CRUD/movie/movie.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';


@NgModule({
  declarations: [
    AppComponent,
    TodoComponent,
    StudentComponent,
    PostComponent,
    ProductComponent,
    MovieComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
