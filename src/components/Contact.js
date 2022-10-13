import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { contactInfo } from '../data';
import { FiSend } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import {
  Button,
  Col,
  Container,
  Form,
  FormControl,
  Info,
  Row,
  StyledContact,
  Error,
} from './styles/Contact.styled';
import { Heading } from './styles/SharedStyles';

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const form = useRef();

  const submitHandler = (data) => {
    console.log(data);
    emailjs
      .sendForm(
        'service_npi6kbb',
        'template_ac8fzpe',
        form.current,
        'RA9xI5MkfucVZepw5'
      )
      .then(
        (result) => {
          console.log(result.text);
        },
        (error) => {
          console.log(error.text);
        }
      );
    reset();
  };

  return (
    <StyledContact id="contact">
      <Container>
        <Heading>Get in touch</Heading>
        <Row>
          <Col>
            <Form ref={form} onSubmit={handleSubmit(submitHandler)}>
              <FormControl>
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className={errors.name && 'invalid'}
                  {...register('name', { required: 'Name is required' })}
                />
                {errors.name && <Error>{errors.name.message}</Error>}
              </FormControl>

              <FormControl>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  className={errors.email && 'invalid'}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                      message: 'Invalid email address',
                    },
                  })}
                />
                {errors.email && <Error>{errors.email.message}</Error>}
              </FormControl>

              <FormControl>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  className={errors.message && 'invalid'}
                  {...register('message', {
                    required: 'Message is required',
                  })}
                />
                {errors.message && <Error>{errors.message.message}</Error>}
              </FormControl>
              <Button type="submit">
                <FiSend /> Send Message
              </Button>
            </Form>
          </Col>
          <Col>
            <Info>
              {contactInfo.map((item, i) => {
                return (
                  <li key={i}>
                    {item.icon}
                    <span>{item.text}</span>
                  </li>
                );
              })}
            </Info>
          </Col>
        </Row>
      </Container>
    </StyledContact>
  );
};

export default Contact;
