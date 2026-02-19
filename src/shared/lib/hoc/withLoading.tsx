import type { ComponentType } from 'react';

interface WithLoadingProps {
  isLoading: boolean;
}
export function withLoading<T extends object>(Component: ComponentType<T>) {
  return (props: T & WithLoadingProps) => {
    const { isLoading, ...restProps } = props;
    if (isLoading) return <div>Загрузка постов ...</div>;
    return <Component {...(restProps as T)} />;
  };
}
