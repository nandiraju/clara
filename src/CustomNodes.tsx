import React from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import {
  Dna,
  Workflow,
  Shield,
  Scan,
  Microscope,
  Server,
  Cloud,
  Brain,
  Globe,
  Flame,
  FlaskConical,
  Package,
  Rocket,
  ShieldCheck,
  Lightbulb,
  Heart,
  Monitor,
} from 'lucide-react';

// Define data types for nodes
export type CardNodeData = {
  title: string;
  subtitle?: string;
  description: string;
  iconName: 'dna' | 'pipelines' | 'shield' | 'imaging' | 'pathology' | 'beyond';
  iconColor: 'green' | 'purple' | 'orange' | 'blue';
  subnote?: string;
  hasServerRack?: boolean;
  handlePosition: 'left' | 'right';
};

// Icon selector component using standard Lucide icons only
const NodeIcon: React.FC<{ name: string; className?: string }> = ({ name, className }) => {
  switch (name) {
    case 'dna':
      return <Dna className={className} size={28} />;
    case 'pipelines':
      return <Workflow className={className} size={28} />;
    case 'shield':
      return <Shield className={className} size={28} />;
    case 'imaging':
      return <Scan className={className} size={28} />;
    case 'pathology':
      return <Microscope className={className} size={28} />;
    case 'beyond':
      return <Server className={className} size={28} />;
    default:
      return <Workflow className={className} size={28} />;
  }
};

// 1. Header Node
export const HeaderNode: React.FC<NodeProps> = () => {
  return (
    <div className="header-node">
      <div className="header-title-container">
        <span className="header-nvidia">NVIDIA</span>
        <span className="header-clara-monai">Clara & MONAI</span>
      </div>
      
      {/* Heartbeat ECG Line */}
      <svg className="header-heartbeat-svg" viewBox="0 0 450 24">
        <path
          d="M 0 12 L 180 12 L 188 4 L 194 20 L 202 2 L 208 16 L 214 12 L 450 12"
          stroke="#4caf50"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      
      <div className="header-subtitle">Visual Reference Notes for Healthcare AI</div>
    </div>
  );
};

// 2. Central Clara Cloud Node
export const ClaraCentralNode: React.FC<NodeProps> = () => {
  return (
    <div className="clara-central-node">
      {/* Target/Source handles */}
      <Handle type="source" position={Position.Left} id="left" style={{ top: '50%' }} />
      <Handle type="source" position={Position.Right} id="right" style={{ top: '50%' }} />
      
      <div className="clara-cloud-icon-container">
        <Cloud size={60} strokeWidth={1.5} />
      </div>
      <div className="clara-central-title">Clara</div>
      <div className="clara-central-subtitle">Healthcare AI Platform</div>
    </div>
  );
};

// 3. Card Node
export const CardNode: React.FC<NodeProps> = (props) => {
  const data = props.data as unknown as CardNodeData;
  const isLeft = data.handlePosition === 'left';
  
  return (
    <div className="card-node">
      {/* Connection handle */}
      <Handle
        type="target"
        position={isLeft ? Position.Left : Position.Right}
        style={{ top: '50%' }}
      />
      
      <div className={`card-icon-container ${data.iconColor}`}>
        <NodeIcon name={data.iconName} />
      </div>
      
      <div className="card-content">
        <div className="card-title">
          {data.title} {data.subtitle && <span>{data.subtitle}</span>}
        </div>
        <div className="card-desc">{data.description}</div>
        
        {data.subnote && (
          <div className="card-subnote">
            <Monitor size={14} />
            <span>{data.subnote}</span>
          </div>
        )}
        
        {data.hasServerRack && (
          <div className="server-rack-container">
            <div className="server-device">
              <div className="server-lights">
                <div className="server-light blink"></div>
                <div className="server-light"></div>
              </div>
              <div className="server-label">GPU-NODE-01</div>
            </div>
            <div className="server-device">
              <div className="server-lights">
                <div className="server-light"></div>
                <div className="server-light blink" style={{ animationDelay: '0.7s' }}></div>
              </div>
              <div className="server-label">GPU-NODE-02</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 4. Comparison Node ("MONAI vs. Clara")
export const ComparisonNode: React.FC<NodeProps> = () => {
  return (
    <div className="comparison-node">
      <div className="comparison-header-badge">MONAI vs. Clara</div>
      
      <div className="comparison-content">
        {/* Left Side: MONAI */}
        <div className="comparison-side left">
          <div className="comparison-side-header">
            <div className="comparison-brand-icon monai-icon">
              <Brain size={34} />
            </div>
            <div className="comparison-brand-name monai-text">MONAI</div>
          </div>
          
          <ul className="comparison-list">
            <li className="comparison-item">
              <div className="comparison-item-icon">
                <Globe size={16} />
              </div>
              <span>Open-source</span>
            </li>
            <li className="comparison-item">
              <div className="comparison-item-icon orange">
                <Flame size={16} fill="currentColor" fillOpacity={0.2} />
              </div>
              <span>PyTorch-friendly</span>
            </li>
            <li className="comparison-item">
              <div className="comparison-item-icon">
                <FlaskConical size={16} />
              </div>
              <span>Research + custom models</span>
            </li>
          </ul>
        </div>
        
        {/* VS Divider in Center */}
        <div className="comparison-divider-container">
          <div className="comparison-divider-line"></div>
          <div className="comparison-vs-circle">
            <span className="comparison-vs-text">VS.</span>
          </div>
          <div className="comparison-arrows">
            <span className="comparison-arrow">←</span>
            <span className="comparison-arrow">→</span>
          </div>
        </div>
        
        {/* Right Side: CLARA */}
        <div className="comparison-side right">
          <div className="comparison-side-header">
            <div className="comparison-brand-icon">
              <Cloud size={32} strokeWidth={2} />
            </div>
            <div className="comparison-brand-name clara-text">CLARA</div>
          </div>
          
          <ul className="comparison-list">
            <li className="comparison-item">
              <div className="comparison-item-icon green-dark">
                <Package size={16} />
              </div>
              <span>Packaged workflows</span>
            </li>
            <li className="comparison-item">
              <div className="comparison-item-icon">
                <Rocket size={16} />
              </div>
              <span>Deployment-oriented</span>
            </li>
            <li className="comparison-item">
              <div className="comparison-item-icon">
                <ShieldCheck size={16} />
              </div>
              <span>Production delivery</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// 5. Footer Banner Node
export const FooterBannerNode: React.FC<NodeProps> = () => {
  return (
    <div className="footer-banner-node">
      {/* Column 1: Clara Deployment */}
      <div className="footer-column">
        <div className="footer-icon-circle">
          <Lightbulb size={20} />
        </div>
        <div className="footer-text">
          <span>Clara</span> = healthcare deployment platform
        </div>
      </div>
      
      <div className="footer-divider"></div>
      
      {/* Column 2: Parabricks Acceleration */}
      <div className="footer-column footer-column-center">
        <span>Parabricks</span> = genomics acceleration
      </div>
      
      <div className="footer-divider"></div>
      
      {/* Column 3: MONAI Toolkit */}
      <div className="footer-column" style={{ justifyContent: 'flex-end', textAlign: 'right' }}>
        <div className="footer-text">
          <span>MONAI</span> = medical imaging AI research toolkit
        </div>
        <div className="footer-icon-circle" style={{ background: '#efeaf5', color: '#8b5cf6' }}>
          <Heart size={20} fill="currentColor" fillOpacity={0.15} />
        </div>
      </div>
    </div>
  );
};
