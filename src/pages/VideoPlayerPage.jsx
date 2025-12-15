import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import Header from '../components/Header';
import Container from '../components/Container';
import Card from '../components/Card';
import Button from '../components/Button';
import { videoLessons } from '../data/mockData';

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${props => props.theme.colors.offWhite};
`;

const VideoContent = styled.div`
  padding: 2rem 0 4rem;
`;

const VideoLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.laptop}) {
    grid-template-columns: 1fr;
  }
`;

const MainContent = styled.div``;

const Sidebar = styled.div``;

const VideoPlayerCard = styled(Card)`
  padding: 0;
  overflow: hidden;
`;

const VideoPlayer = styled.div`
  position: relative;
  width: 100%;
  padding-top: 56.25%; /* 16:9 Aspect Ratio */
  background-color: #000;

  iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
  }
`;

const VideoInfo = styled.div`
  padding: 2rem;
`;

const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  color: ${props => props.theme.colors.darkBlue};
  font-weight: ${props => props.theme.fontWeights.medium};
  font-size: ${props => props.theme.fontSizes.sm};
  cursor: pointer;
  margin-bottom: 1rem;
  padding: 0.5rem 0;
  transition: color 0.3s ease;

  &:hover {
    color: ${props => props.theme.colors.gold};
  }
`;

const VideoTitle = styled.h1`
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 1rem;
  line-height: 1.3;
`;

const VideoMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid ${props => props.theme.colors.lightGray};
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray};

  span:first-child {
    font-size: 1.25rem;
  }
`;

const MetaBadge = styled.span`
  padding: 0.375rem 0.75rem;
  background-color: ${props => props.theme.colors.lightBlue};
  color: ${props => props.theme.colors.darkBlue};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: ${props => props.theme.fontWeights.semibold};
`;

const VideoDescription = styled.p`
  font-size: ${props => props.theme.fontSizes.base};
  color: ${props => props.theme.colors.darkBlue};
  line-height: 1.7;
  margin-bottom: 2rem;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const ProfessorCard = styled(Card)`
  background-color: ${props => props.theme.colors.white};
`;

const ProfessorInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const ProfessorAvatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${props => props.theme.colors.darkBlue}, ${props => props.theme.colors.gold});
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: ${props => props.theme.colors.white};
  flex-shrink: 0;
`;

const ProfessorDetails = styled.div`
  flex: 1;
`;

const ProfessorName = styled.div`
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.25rem;
`;

const ProfessorTitle = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray};
`;

const RelatedVideos = styled(Card)``;

const VideoItem = styled.div`
  padding: 1rem;
  border-left: 3px solid ${props => props.$isActive ? props.theme.colors.gold : props.theme.colors.lightGray};
  background-color: ${props => props.$isActive ? props.theme.colors.lightGold : 'transparent'};
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 0.75rem;
  border-radius: ${props => props.theme.borderRadius.sm};
  display: flex;
  gap: 1rem;

  &:hover {
    background-color: ${props => props.theme.colors.lightBlue};
    border-left-color: ${props => props.theme.colors.darkBlue};
  }
`;

const VideoItemThumbnail = styled.img`
  width: 80px;
  height: 45px;
  object-fit: cover;
  border-radius: ${props => props.theme.borderRadius.sm};
  flex-shrink: 0;
`;

const VideoItemInfo = styled.div`
  flex: 1;
`;

const VideoItemTitle = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.25rem;
  line-height: 1.3;
`;

const VideoItemMeta = styled.div`
  font-size: ${props => props.theme.fontSizes.xs};
  color: ${props => props.theme.colors.gray};
`;

const ProgressCheckbox = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem;
  background-color: ${props => props.$checked ? props.theme.colors.success + '11' : props.theme.colors.lightBlue};
  border-radius: ${props => props.theme.borderRadius.md};
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid ${props => props.$checked ? props.theme.colors.success : 'transparent'};

  &:hover {
    background-color: ${props => props.$checked ? props.theme.colors.success + '22' : props.theme.colors.lightBlue};
  }

  input {
    width: 20px;
    height: 20px;
    cursor: pointer;
  }

  label {
    cursor: pointer;
    font-weight: ${props => props.theme.fontWeights.medium};
    color: ${props => props.theme.colors.darkBlue};
    flex: 1;
  }
`;

const VideoPlayerPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [watched, setWatched] = useState(false);

  // Buscar o vídeo baseado no ID da URL
  const currentVideo = videoLessons.find(v => v.id === parseInt(id)) || videoLessons[0];
  const relatedVideos = videoLessons.filter(v => v.id !== currentVideo.id && v.disciplineId === currentVideo.disciplineId);

  const handleVideoSelect = (videoId) => {
    navigate(`/videoaulas/${videoId}`);
  };

  return (
    <PageWrapper>
      <Header variant="dashboard" />
      <VideoContent>
        <Container>
          <BackButton onClick={() => navigate('/videoaulas')}>
            ← Voltar para Videoaulas
          </BackButton>

          <VideoLayout>
            <MainContent>
              <VideoPlayerCard>
                <VideoPlayer>
                  <iframe
                    src={currentVideo.videoUrl}
                    title={currentVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </VideoPlayer>

                <VideoInfo>
                  <VideoTitle>{currentVideo.title}</VideoTitle>

                  <VideoMeta>
                    <MetaItem>
                      <span>⏱</span>
                      <span>{currentVideo.duration}</span>
                    </MetaItem>
                    <MetaItem>
                      <span>📊</span>
                      <MetaBadge>{currentVideo.level}</MetaBadge>
                    </MetaItem>
                    <MetaItem>
                      <span>📚</span>
                      <span>{currentVideo.discipline}</span>
                    </MetaItem>
                  </VideoMeta>

                  <VideoDescription>
                    {currentVideo.description}
                  </VideoDescription>

                  <ProgressCheckbox $checked={watched} onClick={() => setWatched(!watched)}>
                    <input
                      type="checkbox"
                      checked={watched}
                      onChange={(e) => setWatched(e.target.checked)}
                    />
                    <label>Marcar como assistido</label>
                    {watched && <span>✓</span>}
                  </ProgressCheckbox>

                  <ActionButtons style={{ marginTop: '1.5rem' }}>
                    <Button
                      variant="outline"
                      onClick={() => navigate('/estudo')}
                    >
                      Praticar Questões
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => alert('Aula favoritada!')}
                    >
                      ⭐ Favoritar
                    </Button>
                  </ActionButtons>
                </VideoInfo>
              </VideoPlayerCard>
            </MainContent>

            <Sidebar>
              <ProfessorCard>
                <Card.Title>Professor</Card.Title>
                <Card.Body>
                  <ProfessorInfo>
                    <ProfessorAvatar>👨‍🏫</ProfessorAvatar>
                    <ProfessorDetails>
                      <ProfessorName>{currentVideo.professor}</ProfessorName>
                      <ProfessorTitle>Especialista em {currentVideo.discipline}</ProfessorTitle>
                    </ProfessorDetails>
                  </ProfessorInfo>
                </Card.Body>
              </ProfessorCard>

              {relatedVideos.length > 0 && (
                <RelatedVideos style={{ marginTop: '1.5rem' }}>
                  <Card.Title>Aulas Relacionadas</Card.Title>
                  <Card.Body>
                    {relatedVideos.map((video) => (
                      <VideoItem
                        key={video.id}
                        $isActive={false}
                        onClick={() => handleVideoSelect(video.id)}
                      >
                        <VideoItemThumbnail src={video.thumbnail} alt={video.title} />
                        <VideoItemInfo>
                          <VideoItemTitle>{video.title}</VideoItemTitle>
                          <VideoItemMeta>⏱ {video.duration} • {video.level}</VideoItemMeta>
                        </VideoItemInfo>
                      </VideoItem>
                    ))}
                  </Card.Body>
                </RelatedVideos>
              )}
            </Sidebar>
          </VideoLayout>
        </Container>
      </VideoContent>
    </PageWrapper>
  );
};

export default VideoPlayerPage;
