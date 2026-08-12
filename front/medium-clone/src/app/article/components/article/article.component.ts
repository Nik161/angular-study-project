import {Component, OnDestroy, OnInit} from '@angular/core'
import {select, Store} from '@ngrx/store'
import {getArticleAction} from '../../store/actions/getArticle.action'
import {ActivatedRoute} from '@angular/router'
import {ArticleInterface} from 'src/app/shared/types/article.interface'
import {combineLatest, Observable, Subscription} from 'rxjs'
import {
  articleSelector,
  errorSelector,
  isLoadingSelector,
} from '../../store/selectors'
import {currentUserSelector} from 'src/app/auth/store/selectors'
import {CurrentUserInterface} from 'src/app/shared/types/currentUser.interface'
import {map} from 'rxjs/operators'
import {CursorError} from '@angular/compiler/src/ml_parser/lexer'
import {deleteArticleAction} from '../../store/actions/deleteArticle.action'

@Component({
  selector: 'mc-article',
  templateUrl: './article.component.html',
  styleUrls: ['./article.component.scss'],
})
export class ArticleComponent implements OnInit, OnDestroy {
  slug: string
  article: ArticleInterface | null
  articleSubscription: Subscription
  isLoading$: Observable<boolean>
  error$: Observable<string | null>
  isAuthor$: Observable<boolean>

  constructor(private store: Store, private route: ActivatedRoute) {}

  initializeValues(): void {
    this.slug = this.route.snapshot.paramMap.get('slug')
    this.isLoading$ = this.store.pipe(select(isLoadingSelector))
    this.error$ = this.store.pipe(select(errorSelector))
    this.isAuthor$ = combineLatest(
      this.store.pipe(select(articleSelector)),
      this.store.pipe(select(currentUserSelector))
    ).pipe(
      map(
        ([article, currentUser]: [
          ArticleInterface | null,
          CurrentUserInterface
        ]) => {
          if (!currentUser || !article) return false
          return currentUser.username === article.author.username
        }
      )
    )
  }

  deleteArticle(): void {
    this.store.dispatch(deleteArticleAction({slug: this.slug}))
  }

  initializeListeners(): void {
    this.articleSubscription = this.store
      .pipe(select(articleSelector))
      .subscribe((article: ArticleInterface | null) => (this.article = article))
  }

  fetchData(): void {
    this.initializeValues()
    this.store.dispatch(getArticleAction({slug: this.slug}))
  }

  ngOnInit(): void {
    this.initializeValues()
    this.initializeListeners()
    this.fetchData()
  }
  ngOnDestroy(): void {
    this.articleSubscription.unsubscribe()
  }
}
