import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class PopupService {

  constructor(private snackBar: MatSnackBar) { }


  showSuccess(msg : string) {
    this.snackBar.open(msg, "Close", {
      duration : 2000,
      horizontalPosition : 'right',
      verticalPosition: 'top'
    })
  }
  showError(msg : string) {
    this.snackBar.open(msg, "Close", {
      duration : 2000,
      horizontalPosition : 'right',
      verticalPosition: 'top'
    })
  }
}
