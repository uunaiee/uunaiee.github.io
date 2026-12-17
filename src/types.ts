export type RouteId =
  | 'home'
  | 'about'
  | 'textile'
  | 'indigo-persimmon'
  | 'spinning-weaving'
  | 'dorozome'
  | 'printmaking'
  | 'animation'
  | 'design'
  | 'modules'
  | 'misc'
  | 'nacre';

export type NavigateFn = (route: RouteId) => void;
