import { useSelector } from 'react-redux';
import { selectIsLoading } from '../../redux/loader/selectors';
import Loader from './loader';

const ApiLoader = () => {
  const isLoading = useSelector(selectIsLoading);
  return isLoading ? <Loader /> : null;
};

export default ApiLoader;
