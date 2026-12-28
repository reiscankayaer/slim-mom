import { useEffect, useId, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { api } from '../../services/api';
import { addProduct } from '../../redux/diary/operations';
import { selectDiaryDate } from '../../redux/diary/selectors';
import IconPlus from '../../assets/icons/icon-plus.svg?react';
import styles from './diary-add-product-form.module.css';

const SEARCH_DELAY = 300;

const DiaryAddProductForm = ({ onAdded }) => {
  const dispatch = useDispatch();
  const date = useSelector(selectDiaryDate);
  const listId = useId();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [weight, setWeight] = useState('');
  const [results, setResults] = useState([]);
  const [searchStatus, setSearchStatus] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const submitting = useRef(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const term = query.trim();
    if (!term || selected || !open) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const { data } = await api.get('/products', {
          params: { query: term },
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        setResults(data.products);
        setSearchStatus(data.products.length ? '' : 'No products found.');
      } catch {
        if (!controller.signal.aborted)
          setSearchStatus('Could not search products. Try again.');
      }
    }, SEARCH_DELAY);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, selected, open]);

  const choose = (product) => {
    setSelected(product);
    setQuery(product.title);
    setOpen(false);
    setActive(-1);
    setError('');
    inputRef.current?.focus();
  };

  const handleQuery = (event) => {
    const value = event.target.value;
    setQuery(value);
    setSelected(null);
    setResults([]);
    setActive(-1);
    setSearchStatus(value.trim() ? 'Searching…' : '');
    setOpen(true);
    setError('');
  };

  const expanded =
    open && !selected && Boolean(query.trim()) && results.length > 0;

  const handleKeys = (event) => {
    if (event.key === 'Escape') {
      setOpen(false);
      setActive(-1);
    } else if (expanded && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive((index) =>
        index < 0
          ? step === 1
            ? 0
            : results.length - 1
          : (index + step + results.length) % results.length
      );
    } else if (expanded && event.key === 'Enter' && active >= 0) {
      event.preventDefault();
      choose(results[active]);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting.current) return;
    const grams = Number(weight);
    if (!selected) return setError('Select a product from the suggestions.');
    if (!Number.isFinite(grams) || grams < 0.01 || grams > 100000) {
      return setError('Enter a weight between 0.01 and 100000 grams.');
    }
    if (!date) return setError('Choose a date first.');
    submitting.current = true;
    setSaving(true);
    setError('');
    try {
      await dispatch(
        addProduct({ productId: selected._id, date, weight: grams })
      ).unwrap();
      setQuery('');
      setSelected(null);
      setWeight('');
      setResults([]);
      setOpen(false);
      setSearchStatus('');
      setActive(-1);
      onAdded?.();
    } catch (reason) {
      setError(
        typeof reason === 'string'
          ? reason
          : 'Could not add product. Please try again.'
      );
    } finally {
      submitting.current = false;
      setSaving(false);
    }
  };

  return (
    <form className={styles.wrapper} onSubmit={handleSubmit} noValidate>
      <div className={styles.fields}>
        <div className={styles.product}>
          <input
            ref={inputRef}
            className={styles.input}
            role="combobox"
            aria-label="Enter product name"
            aria-autocomplete="list"
            aria-expanded={expanded}
            aria-controls={expanded ? listId : undefined}
            aria-activedescendant={
              expanded && active >= 0 ? `${listId}-${active}` : undefined
            }
            autoComplete="off"
            placeholder="Enter product name"
            maxLength={100}
            value={query}
            onChange={handleQuery}
            onKeyDown={handleKeys}
            onFocus={() => {
              if (!selected && query.trim() && !open) {
                setResults([]);
                setActive(-1);
                setSearchStatus('Searching…');
                setOpen(true);
              }
            }}
            onBlur={() => {
              setOpen(false);
              setActive(-1);
            }}
            disabled={saving}
          />
          {expanded && (
            <ul id={listId} role="listbox" className={styles.suggestions}>
              {results.map((product, index) => (
                <li
                  key={product._id}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={index === active}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(product)}
                >
                  {product.title}
                </li>
              ))}
            </ul>
          )}
          {open && !selected && searchStatus && (
            <p className={styles.status} role="status">
              {searchStatus}
            </p>
          )}
        </div>
        <input
          className={`${styles.input} ${styles.grams}`}
          aria-label="Grams"
          placeholder="Grams"
          type="number"
          min="0.01"
          max="100000"
          step="any"
          inputMode="decimal"
          value={weight}
          onChange={(event) => {
            setWeight(event.target.value);
            setError('');
          }}
          disabled={saving}
        />
        <button
          className={styles.submit}
          type="submit"
          aria-label="Add product"
          disabled={saving || !date}
        >
          <span className={styles.mobileLabel}>Add</span>
          <IconPlus className={styles.desktopIcon} aria-hidden="true" />
        </button>
      </div>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </form>
  );
};

export default DiaryAddProductForm;
