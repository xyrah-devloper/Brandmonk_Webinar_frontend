import React, { forwardRef } from 'react';

interface CertificateTemplateProps {
  studentName: string;
  courseName: string;
  date: string;
  verifyUrl: string;
  certificateId: string;
  type?: 'Standard' | 'Government';
}

const CertificateTemplate = forwardRef<HTMLDivElement, CertificateTemplateProps>(
  ({ studentName, courseName, date, verifyUrl, certificateId, type = 'Standard' }, ref) => {
    // Generate QR code URL using public API
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${encodeURIComponent(verifyUrl)}`;
    
    // Choose background image based on type
    const bgImage = type === 'Government' ? '/certificate1.png' : '/certificate.png';
    
    // Define styles based on type
    const isGovt = type === 'Government';

    return (
      <div 
        ref={ref} 
        className="relative flex-shrink-0 overflow-hidden" 
        style={{ 
          width: '1000px',
          height: '700px',
          backgroundColor: '#ffffff', 
          color: '#000000',
          fontFamily: 'Georgia, serif'
        }}
      >
        {/* Certificate Background Image */}
        <img 
          src={bgImage} 
          alt="Certificate Background" 
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />

        {/* Content Overlays - Positioned based on actual certificate layout */}
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          
          {/* Student Name - Centered horizontally */}
          {(() => {
            const wordCount = studentName.trim().split(/\s+/).length;
            const nameLength = studentName.length;
            // Calculate font size based on word count and length
            let fontSize = '44px';
            if (wordCount >= 2 || nameLength > 15) {
              fontSize = nameLength > 22 ? '30px' : nameLength > 18 ? '36px' : '38px';
            }
            return (
              <div
                style={{
                  position: 'absolute',
                  top: isGovt ? '290px' : '350px',
                  left: '0',
                  width: '100%',
                  textAlign: 'center',
                  display: 'flex',
                  justifyContent: 'center'
                }}
              >
                <h2
                  style={{
                    fontSize: fontSize,
                    fontWeight: 'bold',
                    color: isGovt ? '#000000' : '#1a1a1a',
                    fontFamily: '"Playfair Display", Georgia, serif',
                    margin: 0,
                    letterSpacing: nameLength > 20 ? '1px' : '2px',
                    lineHeight: '1.3',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {studentName}
                </h2>
              </div>
            );
          })()}

          {/* Course/Webinar Name - Inside the gap on the "participating in the ___ webinar which was" line.
              Names too long for the gap get their own centered line above it. */}
          {(() => {
            const len = courseName.length;
            // >26 chars can't fit the gap — render on its own centered line above it
            const tooLongForGap = !isGovt && len > 26;
            const mediumName = len > 18 && len <= 26;
            const fontSize = isGovt ? '20px' : tooLongForGap ? '15px' : mediumName ? '13px' : '16px';
            const spacing = tooLongForGap ? '1.5px' : mediumName ? '1px' : '2px';
            return (
              <div
                style={{
                  position: 'absolute',
                  top: isGovt ? '435px' : (tooLongForGap ? '404px' : '430px'),
                  left: isGovt || tooLongForGap ? '0' : '395px',
                  width: isGovt || tooLongForGap ? '100%' : '242px',
                  textAlign: 'center',
                  lineHeight: '1'
                }}
              >
                <p
                  style={{
                    fontSize,
                    fontWeight: 'bold',
                    color: isGovt ? '#000000' : '#8B4513',
                    textTransform: 'uppercase',
                    letterSpacing: spacing,
                    fontFamily: 'Arial, sans-serif',
                    margin: 0,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden'
                  }}
                >
                  {courseName}
                </p>
              </div>
            );
          })()}

          {/* Date - Standard template has "held on" baked in; the date follows it on that line */}
          <div
            style={{
              position: 'absolute',
              width: isGovt ? '100%' : 'auto',
              textAlign: isGovt ? 'center' : 'left',
              top: isGovt ? '490px' : '449px',
              left: isGovt ? '0' : '424px',
            }}
          >
            <p
              style={{
                fontSize: isGovt ? '16px' : '17px',
                fontWeight: '600',
                color: isGovt ? '#333333' : '#2c438e',
                fontFamily: 'Poppins, Arial, sans-serif',
                margin: 0,
                whiteSpace: 'nowrap'
              }}
            >
              {date}
            </p>
          </div>

          {/* QR Code & ID - Near NSDC Logo (Stacked) */}
          <div 
            style={{ 
              position: 'absolute',
              bottom: isGovt ? '60px' : '15px', 
              left: isGovt ? '51%' : '520px', 
              transform: isGovt ? 'translateX(-50%)' : 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2px'
            }}
          >
            <img 
              src={qrCodeUrl}
              alt="Verification QR Code"
              style={{
                width: isGovt ? '70px' : '50px',
                height: isGovt ? '70px' : '50px',
                border: '2px solid #333',
                borderRadius: '4px',
                backgroundColor: 'white'
              }}
            />
            {!isGovt && (
              <p 
                style={{ 
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#555555',
                  letterSpacing: '0.5px',
                  fontFamily: 'Poppins, sans-serif',
                  fontStyle: 'normal',
                  margin: 0
                }}
              >
                ID: {certificateId}
              </p>
            )}
          </div>

          {/* Certificate ID for Government Certificate - Right side box */}
          {isGovt && (
            <div 
              style={{ 
                position: 'absolute',
                bottom: '68px',
                right: '69px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '170px',
              }}
            >
              <p 
                style={{ 
                  fontSize: '8px',
                  fontWeight: 500,
                  color: '#333333',
                  letterSpacing: '0.2px',
                  fontFamily: 'Poppins, Helvetica Neue, Helvetica, Arial, sans-serif',
                  fontStyle: 'normal',
                  margin: 0,
                  textAlign: 'center'
                }}
              >
                {certificateId}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }
);

CertificateTemplate.displayName = 'CertificateTemplate';

export default CertificateTemplate;
