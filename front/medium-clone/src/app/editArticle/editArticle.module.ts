import {CommonModule} from '@angular/common'
import {NgModule} from '@angular/core'
import {EditArticleComponent} from './components/createArticle/editArticle.component'
import {RouterModule, Routes} from '@angular/router'
import {ArticleFormModule} from '../shared/modules/articleForm/articleForm.module'
import {EffectsModule} from '@ngrx/effects'
import {UpdateArticleEffect} from './store/effects/updateArticle.effect'
import {StoreModule} from '@ngrx/store'
import {reducers} from './store/reducers'
import {EditArticleService} from './services/editArticle.service'
import {ArticleService as SharedArticleService} from '../shared/services/article.service'
import {GetArticleEffect} from './store/effects/getArticle.effect'
import {LoadingModule} from '../shared/modules/loading/loading.module'

const routes: Routes = [
  {
    path: 'articles/:slug/edit',
    component: EditArticleComponent,
  },
]

@NgModule({
  imports: [
    CommonModule,
    LoadingModule,
    RouterModule.forChild(routes),
    ArticleFormModule,
    EffectsModule.forFeature([UpdateArticleEffect, GetArticleEffect]),
    StoreModule.forFeature('edit Article', reducers),
  ],
  declarations: [EditArticleComponent],
  providers: [EditArticleService, SharedArticleService],
})
export class EditArticleModule {}
