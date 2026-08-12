import {createFeatureSelector, createSelector} from '@ngrx/store'
import {EditArticleStateInterface} from '../types/editArticle.interface'
import {AppStateInterface} from 'src/app/shared/types/appState.interface'

export const editArticleFeatureSelector = createFeatureSelector<
  AppStateInterface,
  EditArticleStateInterface
>('editArticle')

export const isSubmittingSelector = createSelector(
  editArticleFeatureSelector,
  (editAritlceState: EditArticleStateInterface) => editAritlceState.isSubmitting
)

export const validationErrorsSelector = createSelector(
  editArticleFeatureSelector,
  (editAritlceState: EditArticleStateInterface) =>
    editAritlceState.validationErrors
)

export const isLoadingSelector = createSelector(
  editArticleFeatureSelector,
  (editAritlceState: EditArticleStateInterface) => editAritlceState.isLoading
)

export const articleSelector = createSelector(
  editArticleFeatureSelector,
  (editAritlceState: EditArticleStateInterface) => editAritlceState.article
)
