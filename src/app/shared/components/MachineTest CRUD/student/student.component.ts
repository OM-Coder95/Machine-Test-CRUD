import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { studentArr } from 'src/app/shared/consts/student';
import { Istudent } from 'src/app/shared/models/student';
import { PopupService } from 'src/app/shared/services/popup.service';
import { UniqueIdService } from 'src/app/shared/services/unique-id.service';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {

  constructor(private UniqueIdService: UniqueIdService, private PopupService: PopupService) { }

  ngOnInit(): void {
  }

  studentArr: Array<Istudent> = studentArr;


  isInEditMode: boolean = false;
  editId !: string;

  @ViewChild("fNameRef") fNameRef !: ElementRef;
  @ViewChild("lNameRef") lNameRef !: ElementRef;
  @ViewChild("emailRef") emailRef !: ElementRef;
  @ViewChild("contactRef") contactRef !: ElementRef;
  @ViewChild("isActiveRef") isActiveRef !: ElementRef;


  trackById(index: number, stu: Istudent) {
    return stu.id;
  }

  onStudentAdd() {
    let newStudent = {
      id: this.UniqueIdService.getUniqueId(),
      fName: this.fNameRef.nativeElement.value,
      lName: this.lNameRef.nativeElement.value,
      email: this.emailRef.nativeElement.value,
      contact: this.contactRef.nativeElement.value,
      isActive: this.isActiveRef.nativeElement.value === 'true' ? true : false,
    }

    this.studentArr.push(newStudent);
    this.PopupService.showSuccess('Student Added successfully!')

    this.fNameRef.nativeElement.value = '';
    this.lNameRef.nativeElement.value = '';
    this.emailRef.nativeElement.value = '';
    this.contactRef.nativeElement.value = '';
  }

  onStudentEdit(stu: Istudent) {

    this.fNameRef.nativeElement.value = stu.fName
    this.lNameRef.nativeElement.value = stu.lName
    this.emailRef.nativeElement.value = stu.email
    this.contactRef.nativeElement.value = stu.contact
    this.isActiveRef.nativeElement.value = stu.isActive ? 'true' : 'false';

    this.isInEditMode = true;
    this.editId = stu.id;
  }

  onStudentUpdate() {

    let updateId = this.editId;
    let updatedStudent = {
      id: updateId,
      fName: this.fNameRef.nativeElement.value,
      lName: this.lNameRef.nativeElement.value,
      email: this.emailRef.nativeElement.value,
      contact: this.contactRef.nativeElement.value,
      isActive: this.isActiveRef.nativeElement.value === 'true' ? true : false,
    }

    let getIndex = this.studentArr.findIndex(stu => stu.id === updateId);
    if (getIndex !== -1) {
      this.studentArr[getIndex] = updatedStudent;
      this.PopupService.showSuccess('Student updated successfully!')

      this.fNameRef.nativeElement.value = '';
      this.lNameRef.nativeElement.value = '';
      this.emailRef.nativeElement.value = '';
      this.contactRef.nativeElement.value = '';

      this.isInEditMode = false;
      this.editId = '';
    }
  }

  onStudentDelete(deleteId: string) {
    let getConfirm = confirm(`Are you sure, you want to delete this student whose id ${deleteId}`);
    if (getConfirm) {
      let getIndex = this.studentArr.findIndex(stu => stu.id === deleteId);
      if (getIndex !== -1) {
        this.studentArr.splice(getIndex, 1);
        this.PopupService.showSuccess('Student Deleted successfully!')
      }
    }
  }


}
