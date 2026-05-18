// OtpInput component for handling 4-digit OTP input
import React, { useState, useRef } from 'react';
import { Form } from 'react-bootstrap';

// OtpInput component for handling 4-digit OTP input
const OtpInput = ({ onComplete }) => {
  // State to store individual OTP digits
  const [otp, setOtp] = useState(['', '', '', '']);
  // Ref to store references to input elements
  const inputs = useRef([]);

  // Handle change in OTP input fields
  const handleChange = (element, index) => {
    // Ensure only numeric input is allowed
    if (isNaN(element.value)) return false;

    // Update OTP state with new value
    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // Move focus to next input field if available
    if (element.nextSibling) {
      element.nextSibling.focus();
    }
    
    // Call onComplete callback if all digits are filled
    if (newOtp.every(digit => digit !== '')) {
      onComplete(newOtp.join(''));
    }
  };

  return (
    <Form.Group className="d-flex justify-content-between">
      {/* Render 4 input fields for OTP */}
      {otp.map((data, index) => (
        <Form.Control
          key={index}
          type="text"
          maxLength="1"
          ref={(input) => inputs.current[index] = input}
          value={data}
          onChange={(e) => handleChange(e.target, index)}
          onFocus={(e) => e.target.select()}
          className="text-center mx-2"
          style={{ width: '3rem', height: '3rem', fontSize: '1.2rem' }}
        />
      ))}
    </Form.Group>
  );
};

export default OtpInput;

