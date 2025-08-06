import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'

import { ChildrenType } from 'types'
import { getLanguageSelector } from 'selectors'

const LocalizationProvider: React.FC<ChildrenType> = ({ children }) => {
  const { i18n } = useTranslation()
  const language = useSelector(getLanguageSelector)

  useEffect(() => {
    i18n.changeLanguage(language.toLowerCase())
  }, [i18n, language])

  return <>{children}</>
}

export default LocalizationProvider
