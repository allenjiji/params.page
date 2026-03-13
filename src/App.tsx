import { useQueryParams } from './hooks/useQueryParams';
import { BuilderPage } from './pages/BuilderPage';
import { RenderPage } from './pages/RenderPage';

/**
 * App shell — routes between Builder and Render modes
 * based on the presence of URL query parameters.
 */
export default function App() {
    const { hasParams } = useQueryParams();

    return hasParams ? <RenderPage /> : <BuilderPage />;
}
