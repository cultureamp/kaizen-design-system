import React from 'react'
import { Icon } from '~components/Icon'
import { Link } from '~components/Link'
import { useReversedColors } from '~components/utils'
import { mergeClassNames } from '~components/utils/mergeClassNames'
import { type TitleBlockBackLinkType } from '../types'
import styles from './BackLink.module.css'

type BackLinkProps = {
  backLink: TitleBlockBackLinkType | undefined
  hasHamburger: boolean
  automationId: string
}

export const BackLink = ({
  backLink,
  hasHamburger,
  automationId,
}: BackLinkProps): JSX.Element | null => {
  const isReversed = useReversedColors()

  if (!backLink) return null

  return (
    <div className={mergeClassNames(styles.backLinkRow, hasHamburger && styles.hasHamburger)}>
      <Link
        href={backLink.href}
        variant={isReversed ? 'white' : 'secondary'}
        size="extra-small"
        icon={<Icon name="arrow_back" isPresentational shouldMirrorInRTL />}
        iconPosition="start"
        isUnderlined={false}
        className={styles.backLink}
        data-automation-id={automationId}
        data-testid={automationId}
      >
        <span className={styles.text}>{backLink.text}</span>
      </Link>
    </div>
  )
}
