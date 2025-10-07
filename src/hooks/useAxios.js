import { useState, useEffect } from 'react';

import axios from '../utils/api';

const useAxios = ({ url, method, body = null, useLazyQuery = false }) => {
  const [response, setResponse] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);

    await axios
      .get(url)
      .then((res) => {
        setResponse(res.data);
        setLoading(false);
      })
      .catch((err) => {
        // console.log('err', err);
        setError(err);
        setLoading(false);
      });
    setLoading(false);
  };

  useEffect(() => {
    if (method === 'get' && !useLazyQuery) {
      fetchData();
    }
  }, [method, url, body]);

  const execute = async (input) => {
    setLoading(true);
    if (method === 'post') {
      await axios
        .post(url, {
          ...input,
        })
        .then((res) => {
          if (url === 'general/s3/preSignedUrl') {
            setResponse(res.data);
          } else if (res.data && res.data.data) {
            setResponse(res.data.data);
          } else {
            setResponse(res.data);
          }

          setLoading(false);
        })
        .catch((err) => {
          // console.log('err', err);
          setError(err);
          setLoading(false);
        });
    } else if (method === 'put') {
      await axios
        .put(url, {
          ...input,
        })
        .then((res) => {
          setResponse(res.data);
          setLoading(false);
        })
        .catch((err) => {
          // console.log('err', err);
          setError(err);
          setLoading(false);
        });
    } else if (useLazyQuery) {
      fetchData();
    }
  };

  return { response, loading, error, execute };
};

export default useAxios;
