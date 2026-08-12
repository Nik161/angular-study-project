import {Component, Input, OnInit} from '@angular/core'
import {select, Store} from '@ngrx/store'
import {Observable} from 'rxjs'
import {isLoggedInSelector} from 'src/app/auth/store/selectors'

@Component({
  selector: 'mc-feed-toggler',
  templateUrl: './feedToggler.component.html',
})
export class FeedTogglerComponent implements OnInit {
  isLoggenIn$: Observable<boolean>
  @Input('tagName') tagNameProps: string | null

  constructor(private store: Store) {}

  initializeValues() {
    this.isLoggenIn$ = this.store.pipe(select(isLoggedInSelector))
  }

  ngOnInit(): void {
    this.initializeValues()
  }
}
