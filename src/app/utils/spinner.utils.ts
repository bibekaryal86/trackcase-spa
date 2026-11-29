import React from 'react'

import { GlobalState } from '@app/store/redux'
import { RESET_SPINNER, SET_SPINNER } from '@app/types/app.action.types'
import { SpinnerAction } from '@app/types/app.data.types'

export const setSpinner = () => {
  return (dispatch: React.Dispatch<SpinnerAction>, getStore: () => GlobalState): void => {
    dispatch({
      type: SET_SPINNER,
      spinner: {
        isLoading: true,
        requestCount: getStore().spinner.requestCount,
      },
    })
  }
}

export const resetSpinner = () => {
  return (dispatch: React.Dispatch<SpinnerAction>, getStore: () => GlobalState): void => {
    dispatch({
      type: RESET_SPINNER,
      spinner: {
        isLoading: false,
        requestCount: getStore().spinner.requestCount,
      },
    })
  }
}
