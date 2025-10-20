import { FC, ReactNode } from 'react';

import { isString } from 'lodash';
import { Title } from '../Title/Title';
import { Text } from '../Text/Text';

export interface BasePageTemplateProps {
  children: ReactNode;
  title: string;
  rightContent?: ReactNode;
  description?: ReactNode;
  className?: string;
}

const BasePageTemplate: FC<BasePageTemplateProps> = (props) => {
  const { children, rightContent, title, className, description } = props;

  let descriptionContent: ReactNode = null;

  switch (true) {
    case isString(description):
      descriptionContent = <Text size="lg">{description}</Text>;
      break;

    default:
      descriptionContent = description;
  }

  return (
    <div className={className}>
      <div className="mb-16 flex items-center justify-between">
        <Title as="h1">
          {title}
        </Title>

        {rightContent}
      </div>

      {descriptionContent}

      {children}
    </div>
  );
};

export default BasePageTemplate;
