import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { postArr } from 'src/app/shared/consts/post';
import { Ipost } from 'src/app/shared/models/post';
import { PopupService } from 'src/app/shared/services/popup.service';
import { UniqueIdService } from 'src/app/shared/services/unique-id.service';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss']
})
export class PostComponent implements OnInit {

  constructor(private UniqueIdService: UniqueIdService, private PopupService: PopupService) { }

  ngOnInit(): void {
  }

  postArr: Array<Ipost> = postArr;

  isInEditMode: boolean = false;
  editId !: string;

  @ViewChild("postTitleRef") postTitleRef !: ElementRef;
  @ViewChild("bodyRef") bodyRef !: ElementRef;

  trackById(index: number, post: Ipost) {
    return post.id;
  }


  onPostAdd() {
    let newPost = {
      id: this.UniqueIdService.getUniqueId(),
      title: this.postTitleRef.nativeElement.value,
      body: this.bodyRef.nativeElement.value
    }

    this.postArr.push(newPost);
    this.PopupService.showSuccess('Post Added successfully!')

    this.postTitleRef.nativeElement.value = '';
    this.bodyRef.nativeElement.value = '';
  }

  onPostEdit(p: Ipost) {
    this.postTitleRef.nativeElement.value = p.title
    this.bodyRef.nativeElement.value = p.body

    this.isInEditMode = true;
    this.editId = p.id
  }

  onPostUpdate() {
    let updateId = this.editId;
    let updatedPost = {
      id: updateId,
      title: this.postTitleRef.nativeElement.value,
      body: this.bodyRef.nativeElement.value
    }

    let getIndex = this.postArr.findIndex(p => p.id === updateId);
    if (getIndex !== -1) {
      this.postArr[getIndex] = updatedPost;
      this.PopupService.showSuccess('Post Updated successfully!')

      this.postTitleRef.nativeElement.value = '';
      this.bodyRef.nativeElement.value = '';

      this.isInEditMode = false,
        this.editId = '';
    }
  }

  onPostDelete(id: string) {
    let getConfirm = confirm(`Are you sure, You want to delete this post whose id ${id}?`);
    if (getConfirm) {
      let getIndex = this.postArr.findIndex(p => p.id === id);
      if (getIndex !== -1) {
        this.postArr.splice(getIndex, 1);
        this.PopupService.showSuccess('Post Deleted successfully!')
      }
    }
  }
}
