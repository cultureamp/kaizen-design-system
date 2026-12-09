import React from 'react'
import { Icon } from '~components/Icon'
import { Link } from '~components/Link'
import { type TitleBlockBackLinkType } from '../types'
import styles from './BackLink.module.css'

type BackLinkProps = {
  backLink: TitleBlockBackLinkType | undefined
  reversed: boolean
  automationId: string
}

export const BackLink = ({
  backLink,
  reversed,
  automationId,
}: BackLinkProps): JSX.Element | null =>
  backLink ? (
    <div className={styles.backLinkRow}>
      <Link
        href={backLink.href}
        variant={reversed ? 'white' : 'secondary'}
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
  ) : null
