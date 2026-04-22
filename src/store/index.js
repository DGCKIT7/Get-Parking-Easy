import { createStore, applyMiddleware, compose } from 'redux'
import { createLogger } from 'redux-logger'
import thunkMiddleware from 'redux-thunk'
import createSagaMiddleware from 'redux-saga'
import reducers from '../reducers'
import { rootSaga } from '../saga/rootSaga'
import reduxReset from 'redux-reset'

const sagaMiddleware = createSagaMiddleware()
const loggerMiddleware = createLogger({ predicate: () => __DEV__ })

function configureStore(initialState) {
  const enhancer = compose(
    applyMiddleware(
      thunkMiddleware,
      loggerMiddleware,
      sagaMiddleware
    ),
    reduxReset()
  )
  return createStore(reducers, initialState, enhancer)
}


const store = configureStore({})
sagaMiddleware.run(rootSaga)
export default store;