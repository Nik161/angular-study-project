import {createFeatureSelector, createSelector} from '@ngrx/store'
import {CreateArticleStateInterface} from '../types/createArticleState.interface'
import {AppStateInterface} from 'src/app/shared/types/appState.interface'

export const createArticleFeatureSelector = createFeatureSelector<
  AppStateInterface,
  CreateArticleStateInterface
>('auth')

export const isSubmittingSelector = createSelector(
  createArticleFeatureSelector,
  (createAritlceState: CreateArticleStateInterface) =>
    createAritlceState.isSubmitting
)

export const validationErrorsSelector = createSelector(
  createArticleFeatureSelector,
  (createAritlceState: CreateArticleStateInterface) =>
    createAritlceState.validationErrors
)
