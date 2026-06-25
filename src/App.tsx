import React, { useCallback } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  useReactFlow,
  ReactFlowProvider,
} from '@xyflow/react';
import type { Node, Edge } from '@xyflow/react';
import {
  HeaderNode,
  ClaraCentralNode,
  CardNode,
  ComparisonNode,
  FooterBannerNode,
} from './CustomNodes';
import { ZoomIn, ZoomOut, RotateCcw, RefreshCw } from 'lucide-react';

const nodeTypes = {
  headerNode: HeaderNode,
  claraCentralNode: ClaraCentralNode,
  cardNode: CardNode,
  comparisonNode: ComparisonNode,
  footerNode: FooterBannerNode,
};

const initialNodes: Node[] = [
  {
    id: 'header',
    type: 'headerNode',
    position: { x: 20, y: -150 },
    data: {},
    draggable: false,
    selectable: false,
  },
  // Clara Center Node
  {
    id: 'clara-center',
    type: 'claraCentralNode',
    position: { x: 390, y: 265 },
    data: {},
  },
  // Left Column Cards
  {
    id: 'card-genomics',
    type: 'cardNode',
    position: { x: 20, y: 40 },
    data: {
      title: 'Genomics',
      subtitle: '(Parabricks)',
      description: 'Parabricks: GPU-accelerated alignment + variant calling',
      iconName: 'dna',
      iconColor: 'green',
      handlePosition: 'right',
    },
  },
  {
    id: 'card-pipelines',
    type: 'cardNode',
    position: { x: 20, y: 270 },
    data: {
      title: 'Build Your Own Pipelines',
      description: 'For specialized bioinformatics, bring your own models; NVIDIA provides acceleration + frameworks',
      iconName: 'pipelines',
      iconColor: 'green',
      handlePosition: 'right',
    },
  },
  {
    id: 'card-healthcare',
    type: 'cardNode',
    position: { x: 20, y: 500 },
    data: {
      title: 'Healthcare Focus',
      description: 'Healthcare-focused platform for imaging, genomics, and digital health workflows',
      iconName: 'shield',
      iconColor: 'green',
      handlePosition: 'right',
    },
  },
  // Right Column Cards
  {
    id: 'card-imaging',
    type: 'cardNode',
    position: { x: 670, y: 40 },
    data: {
      title: 'Medical Imaging',
      description: 'AI models for segmentation and tissue / pattern detection',
      iconName: 'imaging',
      iconColor: 'green',
      subnote: 'Uses external viewers',
      handlePosition: 'left',
    },
  },
  {
    id: 'card-pathology',
    type: 'cardNode',
    position: { x: 670, y: 270 },
    data: {
      title: 'Digital Pathology',
      description: 'AI for whole-slide pathology and tissue pattern detection',
      iconName: 'pathology',
      iconColor: 'purple',
      subnote: 'Uses external viewers',
      handlePosition: 'left',
    },
  },
  {
    id: 'card-beyond',
    type: 'cardNode',
    position: { x: 670, y: 500 },
    data: {
      title: 'Beyond Clara',
      description: 'Broader healthcare ecosystem: MONAI + GPU infrastructure',
      iconName: 'beyond',
      iconColor: 'blue',
      hasServerRack: true,
      handlePosition: 'left',
    },
  },
  // Comparison Node
  {
    id: 'comparison-section',
    type: 'comparisonNode',
    position: { x: 20, y: 730 },
    data: {},
    draggable: true,
  },
  // Footer Banner Node
  {
    id: 'footer-banner',
    type: 'footerNode',
    position: { x: 20, y: 990 },
    data: {},
    draggable: true,
  },
];

const initialEdges: Edge[] = [
  // Left connections
  {
    id: 'edge-genomics',
    source: 'clara-center',
    sourceHandle: 'left',
    target: 'card-genomics',
    animated: true,
    style: { stroke: '#4caf50', strokeWidth: 3, strokeDasharray: '4 4' },
  },
  {
    id: 'edge-pipelines',
    source: 'clara-center',
    sourceHandle: 'left',
    target: 'card-pipelines',
    animated: true,
    style: { stroke: '#4caf50', strokeWidth: 3, strokeDasharray: '4 4' },
  },
  {
    id: 'edge-healthcare',
    source: 'clara-center',
    sourceHandle: 'left',
    target: 'card-healthcare',
    animated: true,
    style: { stroke: '#4caf50', strokeWidth: 3, strokeDasharray: '4 4' },
  },
  // Right connections
  {
    id: 'edge-imaging',
    source: 'clara-center',
    sourceHandle: 'right',
    target: 'card-imaging',
    animated: true,
    style: { stroke: '#4caf50', strokeWidth: 3, strokeDasharray: '4 4' },
  },
  {
    id: 'edge-pathology',
    source: 'clara-center',
    sourceHandle: 'right',
    target: 'card-pathology',
    animated: true,
    style: { stroke: '#4caf50', strokeWidth: 3, strokeDasharray: '4 4' },
  },
  {
    id: 'edge-beyond',
    source: 'clara-center',
    sourceHandle: 'right',
    target: 'card-beyond',
    animated: true,
    style: { stroke: '#4caf50', strokeWidth: 3, strokeDasharray: '4 4' },
  },
];

const FlowContent: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);
  const { zoomIn, zoomOut, fitView } = useReactFlow();

  const handleReset = useCallback(() => {
    fitView({ duration: 800, padding: 0.15 });
  }, [fitView]);

  const handleResetLayout = useCallback(() => {
    setNodes((nds) =>
      nds.map((node) => {
        const initialNode = initialNodes.find((n) => n.id === node.id);
        if (initialNode) {
          return {
            ...node,
            position: { ...initialNode.position },
          };
        }
        return node;
      })
    );
    // Also fit the view after updating node positions
    setTimeout(() => {
      fitView({ duration: 800, padding: 0.15 });
    }, 50);
  }, [setNodes, fitView]);

  return (
    <div className="app-container">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.5}
        maxZoom={1.5}
        defaultMarkerColor="#4caf50"
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#cbd5e1" />
      </ReactFlow>

      {/* Modern Dashboard Controls */}
      <div className="controls-container">
        <button className="control-button" onClick={() => zoomIn({ duration: 300 })} title="Zoom In">
          <ZoomIn size={20} />
        </button>
        <button className="control-button" onClick={() => zoomOut({ duration: 300 })} title="Zoom Out">
          <ZoomOut size={20} />
        </button>
        <button className="control-button" onClick={handleReset} title="Reset View">
          <RotateCcw size={20} />
        </button>
        <button className="control-button" onClick={handleResetLayout} title="Reset Node Positions">
          <RefreshCw size={20} />
        </button>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ReactFlowProvider>
      <FlowContent />
    </ReactFlowProvider>
  );
}
