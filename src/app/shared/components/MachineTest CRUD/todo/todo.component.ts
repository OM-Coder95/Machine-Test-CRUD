import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { todoArr } from 'src/app/shared/consts/todo';
import { Itodo2 } from 'src/app/shared/models/todo';
import { PopupService } from 'src/app/shared/services/popup.service';
import { UniqueIdService } from 'src/app/shared/services/unique-id.service';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {

  constructor(private UniqueIdService: UniqueIdService, private PopupService: PopupService) { }

  ngOnInit(): void {
  }

  @ViewChild("todoNameRef") todoNameRef !: ElementRef;
  @ViewChild("isCompletedRef") isCompletedRef !: ElementRef;

  todoArr: Array<Itodo2> = todoArr;

  isInEditMode: boolean = false;
  editId !: string;

  trackById(index: number, todo: Itodo2) {
    return todo.todoId;
  }

  onTodoAdd() {
    let newTodo = {
      todoId: this.UniqueIdService.getUniqueId(),
      todoItem: this.todoNameRef.nativeElement.value,
      isCompleted: this.isCompletedRef.nativeElement.value === "true" ? true : false
    }

    this.todoArr.push(newTodo);
    this.PopupService.showSuccess('Todo Added successfully!')
    this.todoNameRef.nativeElement.value = ''

  }

  onTodoEdit(todo: Itodo2) {
    this.todoNameRef.nativeElement.value = todo.todoItem,
      this.isCompletedRef.nativeElement.value = todo.isCompleted ? 'true' : 'false'

    this.editId = todo.todoId;
    this.isInEditMode = true;
  }

  onTodoUpdate() {
    let updateId = this.editId;
    let updatedTodo = {
      todoId: updateId,
      todoItem: this.todoNameRef.nativeElement.value,
      isCompleted: this.isCompletedRef.nativeElement.value === "true" ? true : false
    }

    let getIndex = this.todoArr.findIndex(todo => todo.todoId === updateId);
    if (getIndex !== -1) {
      this.todoArr[getIndex] = updatedTodo;
      this.PopupService.showSuccess('Todo Updated successfully!')

      this.todoNameRef.nativeElement.value = '';
      this.editId = '';
      this.isInEditMode = false;
    }
  }

  onTodoDelete(deleteId: string) {
    let getConfirm = confirm(`Are you sure, You want to delet this todo with id ${deleteId}`);
    if (getConfirm) {
      let getIndex = this.todoArr.findIndex(todo => todo.todoId === deleteId);
      if (getIndex !== -1) {
        this.todoArr.splice(getIndex, 1);
        this.PopupService.showSuccess('Todo Deleted successfully!')
      }
    }
  }

  onStateChange(todoId: string, eve: Event) {
    let checkbox = eve.target as HTMLInputElement;

    let todo = this.todoArr.find(t => t.todoId === todoId);

    if (todo) {
      todo.isCompleted = checkbox.checked;
      this.PopupService.showSuccess('Todo isCompleted state updated successfully!')
    }
  }

}
