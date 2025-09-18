'use client';

import { FC, useRef, useState } from 'react';
import { Row, Col } from 'reactstrap';
import Image from 'next/image';
import classNames from 'classnames';
import { Swiper, SwiperSlide, SwiperRef } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import { Typography } from '@/modules/core/components/typography';
import { Button } from '@/modules/core/components/button';
import { ArrowIcon } from '@/modules/core/components/arrow-icon';

import styles from './home-list.module.scss';
import { SLIDER_DELAY } from '@/modules/home/constants/config';
import { SLIDER_DATA } from '../../constants/data';

export const HomeList: FC = () => {
  const sliderRef = useRef<SwiperRef>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState<string>('');

  const onNext = () => {
    sliderRef.current?.swiper.slideNext();
  };

  const onPrev = () => {
    sliderRef.current?.swiper.slidePrev();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      setUploadedFile(null);
      setUploadError('');
      return;
    }

    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    const fileType = file.type;

    if (!allowedTypes.includes(fileType)) {
      setUploadError('Please upload only PDF or DOCX files');
      setUploadedFile(null);
      return;
    }

    const maxSize = 10 * 1024 * 1024; // (max 10MB)
    if (file.size > maxSize) {
      setUploadError('File size must be less than 10MB');
      setUploadedFile(null);
      return;
    }

    setUploadedFile(file);
    setUploadError('');
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const removeFile = () => {
    setUploadedFile(null);
    setUploadError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Row className={styles.wrapper}>
      <Col className={styles.card} xs={12} md={5}>
        <div className={styles.videoContainer}>
          <iframe
            width='100%'
            height='100%'
            src='https://www.youtube.com/embed/vVCNBOULens'
            title='FINTECH SUMMIT 2024: Roger Rouhana, CEO, Alpheya'
            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
            referrerPolicy='strict-origin-when-cross-origin'
            allowFullScreen
          />
        </div>
      </Col>
      <Col className={styles.card} xs={12} md={5}>
        <div
          className={styles.imageContainer}
          onClick={handleUploadClick}
          style={{ cursor: 'pointer' }}
        >
          <div className={styles.imageInner}>
            <Image src='/icons/upload.svg' alt='upload' fill />
          </div>
        </div>

        <input
          ref={fileInputRef}
          type='file'
          accept='.pdf,.docx'
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />

        {uploadedFile ? (
          <div className={styles.uploadedFile}>
            <Typography size='lg' fontFamily='pt' className='mb-1'>
              File Uploaded
            </Typography>
            <Typography size='md' className={styles.fileName}>
              {uploadedFile.name}
            </Typography>
            <Button
              outline
              size='sm'
              onClick={removeFile}
              className={styles.removeButton}
            >
              Remove File
            </Button>
          </div>
        ) : (
          <div>
            <Typography size='lg' fontFamily='pt' className='mb-1'>
              Upload CV
            </Typography>
            <Typography>( PDF or DOCX )</Typography>
            {uploadError && (
              <Typography size='sm' className={styles.errorText}>
                {uploadError}
              </Typography>
            )}
          </div>
        )}
      </Col>
      <Col className={classNames(styles.card, styles.comments)} xs={12} md={5}>
        <Swiper
          ref={sliderRef}
          modules={[Autoplay]}
          autoplay={{ delay: SLIDER_DELAY }}
          slidesPerView={1}
          loop
          className={styles.slider}
        >
          {SLIDER_DATA.map((item) => (
            <SwiperSlide key={item.name} className={styles.slide}>
              <div className={styles.avatar}>
                <Image src='/images/avatar.png' alt='avatar' fill />
              </div>
              <Typography size='md' fontFamily='pt' className='mb-2'>
                {item.name}
              </Typography>
              <Typography className={styles.description}>
                {item.comment}
              </Typography>
            </SwiperSlide>
          ))}
          <div className={styles.navigation}>
            <Button
              outline
              className={classNames(styles.button, styles.prev, 'p-2')}
              onClick={onPrev}
            >
              <ArrowIcon className={classNames(styles.icon)} />
            </Button>
            <Button
              outline
              onClick={onNext}
              className={classNames(styles.button, styles.next, 'p-2')}
            >
              <ArrowIcon className={classNames(styles.icon)} />
            </Button>
          </div>
        </Swiper>
      </Col>
      <Col
        className={classNames(styles.card, styles.reversedGradient)}
        xs={12}
        md={5}
      >
        <Typography size='xl' fontFamily='pt'>
          Enhance with AI
        </Typography>
      </Col>
    </Row>
  );
};
