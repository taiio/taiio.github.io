import { format } from 'sql-formatter'

export const TAB_SIZE = 4

export const formatSql = (query: string) =>
  format(query, { language: 'postgresql', tabWidth: TAB_SIZE, keywordCase: 'upper' })
