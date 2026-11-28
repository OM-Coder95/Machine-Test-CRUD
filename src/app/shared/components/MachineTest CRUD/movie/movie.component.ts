import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { get } from 'http';
import { genresArr, movieArr } from 'src/app/shared/consts/movie';
import { Imovie } from 'src/app/shared/models/movie';
import { PopupService } from 'src/app/shared/services/popup.service';
import { UniqueIdService } from 'src/app/shared/services/unique-id.service';

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.scss']
})
export class MovieComponent implements OnInit {

  constructor(private UniqueIdService: UniqueIdService, private PopupService : PopupService) { }

  ngOnInit(): void {
  }

  movieArr: Array<Imovie> = movieArr;
  genresArr: Array<string> = genresArr;

  isInEditMode: boolean = false;
  editId !: string;

  @ViewChild("movieNameRef") movieNameRef !: ElementRef;
  @ViewChild("directorRef") directorRef !: ElementRef;
  @ViewChild("genreRef") genreRef !: ElementRef;
  @ViewChild("ratingRef") ratingRef !: ElementRef;
  @ViewChild("releaseYearRef") releaseYearRef !: ElementRef;
  @ViewChild("posterRef") posterRef !: ElementRef;
  @ViewChild("contentRef") contentRef !: ElementRef;


  trackById(index: number, movie: Imovie) {
    return movie.id;
  }

  onMovieAdd() {
    let newMovie = {
      id: this.UniqueIdService.getUniqueId(),
      movieName: this.movieNameRef.nativeElement.value,
      director: this.directorRef.nativeElement.value,
      genre: this.genreRef.nativeElement.value,
      releaseYear: this.releaseYearRef.nativeElement.value,
      rating: this.ratingRef.nativeElement.value,
      poster: this.posterRef.nativeElement.value,
      content: this.contentRef.nativeElement.value,
    }

    this.movieArr.push(newMovie);
    this.PopupService.showSuccess('Movie Added successfully!')

    this.movieNameRef.nativeElement.value = '';
    this.directorRef.nativeElement.value = '';
    this.genreRef.nativeElement.value = '';
    this.releaseYearRef.nativeElement.value = '';
    this.ratingRef.nativeElement.value = '';
    this.posterRef.nativeElement.value = '';
    this.contentRef.nativeElement.value = '';
  }

  onMovieEdit(m: Imovie) {
    this.movieNameRef.nativeElement.value = m.movieName;
    this.directorRef.nativeElement.value = m.director;
    this.genreRef.nativeElement.value = m.genre;
    this.releaseYearRef.nativeElement.value = m.releaseYear;
    this.ratingRef.nativeElement.value = m.rating;
    this.posterRef.nativeElement.value = m.poster;
    this.contentRef.nativeElement.value = m.content;

    this.isInEditMode = true;
    this.editId = m.id;
  }



  onMovieUpdate() {
    let updateId = this.editId;

    let updatedMovie = {
      id: updateId,
      movieName: this.movieNameRef.nativeElement.value,
      director: this.directorRef.nativeElement.value,
      genre: this.genreRef.nativeElement.value,
      releaseYear: this.releaseYearRef.nativeElement.value,
      rating: this.ratingRef.nativeElement.value,
      poster: this.posterRef.nativeElement.value,
      content: this.contentRef.nativeElement.value,
    }

    let getIndex = this.movieArr.findIndex(m => m.id === updateId);
    if (getIndex !== -1) {
      this.movieArr[getIndex] = updatedMovie;
       this.PopupService.showSuccess('Movie Updated successfully!')

      this.movieNameRef.nativeElement.value = '';
      this.directorRef.nativeElement.value = '';
      this.genreRef.nativeElement.value = '';
      this.releaseYearRef.nativeElement.value = '';
      this.ratingRef.nativeElement.value = '';
      this.posterRef.nativeElement.value = '';
      this.contentRef.nativeElement.value = '';

      this.isInEditMode = false;
      this.editId = '';

    }
  }

  onMovieDelete(deleteId: string) {
    let getConfirm = confirm(`Are you sure, You want to delete this movie whose id ${deleteId}?`);
    if (getConfirm) {
      let getIndex = this.movieArr.findIndex(m => m.id === deleteId);
      if (getIndex !== -1) {
        this.movieArr.splice(getIndex, 1);
         this.PopupService.showSuccess('Movie Deleted successfully!')
      }

    }
  }




}
