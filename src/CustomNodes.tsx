import React from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import {
  Dna,
  Network,
  Cpu,
  Shield,
  Monitor,
  Microscope,
  Server,
  Cloud,
  Plus,
  Flame,
  FlaskConical,
  Package,
  Rocket,
  ShieldCheck,
  Lightbulb,
  Heart,
  Globe,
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

// Icon selector component
const NodeIcon: React.FC<{ name: string; className?: string }> = ({ name, className }) => {
  switch (name) {
    case 'dna':
      return <Dna className={className} size={28} />;
    case 'pipelines':
      return (
        <div style={{ position: 'relative', width: 28, height: 28 }}>
          <Network className={className} size={18} style={{ position: 'absolute', top: 0, left: 0 }} />
          <Cpu className={className} size={18} style={{ position: 'absolute', bottom: 0, right: 0 }} />
        </div>
      );
    case 'shield':
      return <Shield className={className} size={28} fill="currentColor" fillOpacity={0.1} />;
    case 'imaging':
      return <Monitor className={className} size={28} />;
    case 'pathology':
      return <Microscope className={className} size={28} />;
    case 'beyond':
      return <Server className={className} size={28} />;
    default:
      return <Cpu className={className} size={28} />;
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
        {/* Flat left line */}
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
        <Plus size={24} className="clara-cloud-plus" strokeWidth={3} />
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

// Custom Brain SVG for MONAI Icon
const BrainIcon: React.FC<{ size?: number; className?: string }> = ({ size = 48, className }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Left Hemisphere (Circuit/Leaf style) */}
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-.75A3.25 3.25 0 0 1 5.5 18.75v-.5A2.75 2.75 0 0 1 2.75 15.5h-.25A1.5 1.5 0 0 1 1 14v-2.5A1.5 1.5 0 0 1 2.5 10h.25A2.75 2.75 0 0 1 5.5 7.25v-.5a3.25 3.25 0 0 1 3.25-3.25h.75z" fill="currentColor" fillOpacity="0.1" />
      {/* Right Hemisphere (Organized Lobes) */}
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 2.5 2.5h.75A3.25 3.25 0 0 0 18.5 18.75v-.5A2.75 2.75 0 0 0 21.25 15.5h.25A1.5 1.5 0 0 0 23 14v-2.5A1.5 1.5 0 0 0 21.5 10h-.25A2.75 2.75 0 0 0 18.5 7.25v-.5A3.25 3.25 0 0 0 15.25 3.5h-.75z" fill="none" />
      {/* Inside Details */}
      <path d="M6 10h4M6 14h4M18 10h-4M18 14h-4" />
    </svg>
  );
};

// 4. Comparison Node ("MONAI vs Clara")
export const ComparisonNode: React.FC<NodeProps> = () => {
  return (
    <div className="comparison-node">
      <div className="comparison-header-badge">MONAI vs. Clara</div>
      
      <div className="comparison-content">
        {/* Left Side: MONAI */}
        <div className="comparison-side left">
          <div className="comparison-side-header">
            <div className="comparison-brand-icon monai-icon">
              <BrainIcon size={34} />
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
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Cloud size={30} strokeWidth={1.5} />
                <Plus size={12} style={{ position: 'absolute', top: '48%', left: '50%', transform: 'translate(-50%, -50%)', fontWeight: 'bold' }} />
              </div>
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
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Heart size={20} fill="currentColor" fillOpacity={0.1} />
            <Plus size={8} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontWeight: 'bold', color: 'white' }} />
          </div>
        </div>
      </div>
    </div>
  );
};
