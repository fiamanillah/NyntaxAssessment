function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={`rounded-2xl shadow-md p-5 bg-white border border-gray-200 ${className}`}>
            {children}
        </div>
    );
}

export default Card;
