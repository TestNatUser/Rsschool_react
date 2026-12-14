import { useState } from 'react';

function ErrorTrigger() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    throw new Error('Test error from ErrorTrigger');
  }

  return (
    <button type="button" onClick={() => setHasError(true)}>
      Test Error Boundary
    </button>
  );
}

export default ErrorTrigger;
