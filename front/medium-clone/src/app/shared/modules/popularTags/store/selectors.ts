import {createFeatureSelector, createSelector} from '@ngrx/store'
import {AppStateInterface} from 'src/app/shared/types/appState.interface'
import {PopularTagsStateInterface} from '../types/popularTagsState.interface'

export const popularTagFeatureSelector = createFeatureSelector<
  AppStateInterface,
  PopularTagsStateInterface
>('popularTags')

export const popularTagsSelector = createSelector(
  popularTagFeatureSelector,
  (popularTagsState: PopularTagsStateInterface) => popularTagsState.data
)

export const isLoadingSelector = createSelector(
  popularTagFeatureSelector,
  (popularTagsState: PopularTagsStateInterface) => popularTagsState.isLoading
)

export const errorSelector = createSelector(
  popularTagFeatureSelector,
  (popularTagsState: PopularTagsStateInterface) => popularTagsState.error
)
