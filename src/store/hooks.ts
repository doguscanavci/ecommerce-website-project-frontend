import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './store';

// Bileşenlerde useSelector / useDispatch yerine bunları kullanacağız:
// state ve dispatch tipleri her seferinde elle yazılmadan otomatik gelir.
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
