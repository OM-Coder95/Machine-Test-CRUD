import { Component, ElementRef, getNgModuleById, OnInit, ViewChild } from '@angular/core';
import { get } from 'http';
import { catchError } from 'rxjs';
import { categoriesArr, productArr } from 'src/app/shared/consts/product';
import { Iproduct } from 'src/app/shared/models/product';
import { PopupService } from 'src/app/shared/services/popup.service';
import { UniqueIdService } from 'src/app/shared/services/unique-id.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {

  constructor(private UniqueIdService: UniqueIdService, private PopupService: PopupService) { }

  ngOnInit(): void {
  }

  productArr: Array<Iproduct> = productArr;
  categoriesArr: Array<string> = categoriesArr;

  isInEditMode: boolean = false;
  editId !: string;

  @ViewChild("productNameRef") productNameRef !: ElementRef;
  @ViewChild("priceRef") priceRef !: ElementRef;
  @ViewChild("categoryRef") categoryRef !: ElementRef;
  @ViewChild("productImgRef") productImgRef !: ElementRef;
  @ViewChild("isAvailableRef") isAvailableRef !: ElementRef;

  trackById(index: number, p: Iproduct) {
    return p.id;
  }


  onProductAdd() {
    let newProd = {
      id: this.UniqueIdService.getUniqueId(),
      productName: this.productNameRef.nativeElement.value,
      price: this.priceRef.nativeElement.value,
      category: this.categoryRef.nativeElement.value,
      productImg: this.productImgRef.nativeElement.value,
      isAvailable: this.isAvailableRef.nativeElement.value === 'true' ? true : false
    }

    this.productArr.push(newProd);
    this.PopupService.showSuccess('Product Added successfully!')

    this.productNameRef.nativeElement.value = '';
    this.priceRef.nativeElement.value = '';
    this.categoryRef.nativeElement.value = '';
    this.productImgRef.nativeElement.value = '';
  }

  onProdctEdit(prod: Iproduct) {
    this.productNameRef.nativeElement.value = prod.productName
    this.priceRef.nativeElement.value = prod.price
    this.categoryRef.nativeElement.value = prod.category
    this.productImgRef.nativeElement.value = prod.productImg
    this.isAvailableRef.nativeElement.value = prod.isAvailable ? 'true' : 'false'

    this.isInEditMode = true;
    this.editId = prod.id;
  }

  onProductUpdate() {
    let updateId = this.editId;

    let updatedProd = {
      id: updateId,
      productName: this.productNameRef.nativeElement.value,
      price: this.priceRef.nativeElement.value,
      category: this.categoryRef.nativeElement.value,
      productImg: this.productImgRef.nativeElement.value,
      isAvailable: this.isAvailableRef.nativeElement.value === 'true' ? true : false
    }

    let getIndex = this.productArr.findIndex(prod => prod.id === updateId);
    if (getIndex !== -1) {
      this.productArr[getIndex] = updatedProd;
      this.PopupService.showSuccess('Product Updated successfully!')

      this.productNameRef.nativeElement.value = '';
      this.priceRef.nativeElement.value = '';
      this.categoryRef.nativeElement.value = '';
      this.productImgRef.nativeElement.value = '';

      this.isInEditMode = false;
      this.editId = '';
    }
  }

  onProductDelete(deleteId: string) {
    let getConfirm = confirm(`Are you sure, you want to delete this Product whose Id ${deleteId}?`);
    if (getConfirm) {
      let getIndex = this.productArr.findIndex(prod => prod.id === deleteId);
      if (getIndex !== -1) {
        this.productArr.splice(getIndex, 1);
        this.PopupService.showSuccess('Product Deleted successfully!')
      }
    }
  }

}
